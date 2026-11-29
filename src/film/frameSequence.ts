/**
 * ============================================================================
 *  FRAME SEQUENCE — the reusable scroll-driven film player.
 *
 *  Owns everything about the 719-frame sequence:
 *    initializeFrameSequence()  — size the canvas, start the render loop
 *    loadFrame(index)           — decode + cache one frame
 *    preloadFrames(indices?)    — priority-load a set (or all, in idle batches)
 *    renderFrame(index)         — draw the nearest available frame to the canvas
 *    setProgress(progress)      — 0..1 → frame position, draw immediately
 *    destroyFrameSequence()     — release everything
 *
 *  Smoothness strategy:
 *    - Progress is kept as a FLOAT frame position and eased toward the scroll
 *      target, so tiny scroll jitters never snap the image.
 *    - Adjacent frames are cross-faded by the fractional part, so the film
 *      never visibly steps from one whole frame to the next.
 *    - Frames are decoded before they enter the cache, and a scroll-direction
 *      window around the playhead is loaded ahead of time.
 *
 *  Frames are drawn COVERED and centred, so the character always occupies the
 *  same area of the stage as the composition was designed around.
 *  ============================================================================
 */

export const FRAME_COUNT = 719;
export const FRAME_W = 1280;
export const FRAME_H = 720;

export type FrameSource = (index: number) => string;

export type FramePlayerOptions = {
  canvas: HTMLCanvasElement;
  getProgress: () => number;
  reduced: boolean;
  source?: FrameSource;
  onReady?: () => void;
  onLoadProgress?: (fraction: number) => void;
  onHue?: (h: number, s: number, l: number) => void;
};

export interface FramePlayer {
  initializeFrameSequence: () => void;
  loadFrame: (index: number) => Promise<HTMLImageElement>;
  preloadFrames: (indices?: number[]) => Promise<void>;
  renderFrame: (index: number) => boolean;
  setProgress: (progress: number) => void;
  destroyFrameSequence: () => void;
  isReady: () => boolean;
}

function pad(num: number): string {
  return String(num).padStart(6, "0");
}

function defaultSource(index: number): string {
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  return `${mobile ? "frames/mobile" : "frames"}/frame_${pad(index + 1)}.webp`;
}

function clampPosition(progress: number): number {
  const len = FRAME_COUNT - 1;
  return Math.min(len, Math.max(0, progress * len));
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, Math.round(l * 100)];
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h /= 6;
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function createFramePlayer(options: FramePlayerOptions): FramePlayer {
  const {
    canvas,
    getProgress,
    reduced,
    source = defaultSource,
    onReady,
    onLoadProgress,
    onHue,
  } = options;

  const cache: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
  const inFlight = new Map<number, Promise<HTMLImageElement>>();
  const thumb = document.createElement("canvas");
  thumb.width = 24;
  thumb.height = 24;
  const thumbCtx = thumb.getContext("2d", { willReadFrequently: true });

  let ctx: CanvasRenderingContext2D | null = null;
  let cancelled = false;
  let initialized = false;
  let ready = false;
  let loadedCount = 0;
  let lastPosition = -1;
  let lastHueIndex = -1;
  let lastHueAt = 0;
  let lastImage: HTMLImageElement | null = null;
  let displayPosition = 0;
  let lastTime = 0;
  let rafId = 0;
  let resizeObserver: ResizeObserver | null = null;

  // Scroll-direction lookahead. One window batch runs at a time; the latest
  // requested centre is remembered and picked up when the batch finishes.
  let lastWindowCenter = -1;
  let lastWindowAt = 0;
  let windowLoading = false;
  let pendingWindowCenter: number | null = null;
  let lastActivityAt = 0;

  const getContext = (): CanvasRenderingContext2D | null => {
    if (ctx) return ctx;
    ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
    }
    return ctx;
  };

  const publishHue = (img: HTMLImageElement) => {
    // No consumer → skip the downscale + pixel readback entirely.
    if (!onHue || !thumbCtx) return;
    const now = performance.now();
    if (now - lastHueAt < 160) return;
    lastHueAt = now;
    thumbCtx.clearRect(0, 0, 24, 24);
    thumbCtx.drawImage(img, 0, 0, 24, 24);
    try {
      const { data } = thumbCtx.getImageData(0, 0, 24, 24);
      let r = 0;
      let g = 0;
      let b = 0;
      for (let i = 0; i < 576; i++) {
        r += data[i * 4];
        g += data[i * 4 + 1];
        b += data[i * 4 + 2];
      }
      const [h, s, l] = rgbToHsl(r / 576, g / 576, b / 576);
      onHue?.(h, Math.max(s, 24), l);
    } catch {
      /* canvas not readable — ignore */
    }
  };

  const drawFrame = (img: HTMLImageElement, alpha: number) => {
    const context = getContext();
    if (!context) return;
    const cw = canvas.width;
    const ch = canvas.height;
    if (!cw || !ch) return;
    // Cover mode: scale so the frame always fills the full canvas, cropping edges
    const scale = Math.max(cw / FRAME_W, ch / FRAME_H);
    const dw = FRAME_W * scale;
    const dh = FRAME_H * scale;
    context.globalAlpha = alpha;
    context.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    context.globalAlpha = 1;
    lastImage = img;
  };

  const nearest = (index: number, maxDistance = 12): HTMLImageElement | null => {
    if (cache[index]) return cache[index];
    for (let offset = 1; offset <= maxDistance; offset++) {
      const prev = cache[index - offset];
      if (prev) return prev;
      const next = cache[index + offset];
      if (next) return next;
    }
    return null;
  };

  /**
   * Draw a float frame position. When both neighbouring frames are cached,
   * the later one is blended in by the fractional part — this is what turns
   * discrete frames into continuous motion.
   */
  const renderAt = (position: number, force = false): boolean => {
    if (cancelled) return false;
    const max = FRAME_COUNT - 1;
    const pos = Math.min(max, Math.max(0, position));
    if (!force && Math.abs(pos - lastPosition) < 0.0008) return false;

    const i0 = Math.floor(pos);
    const i1 = Math.min(max, i0 + 1);
    const t = pos - i0;
    const a = cache[i0];
    const b = cache[i1];

    if (a && b && t > 0.02 && i1 !== i0) {
      drawFrame(a, 1);
      drawFrame(b, t);
    } else if (a) {
      drawFrame(a, 1);
    } else if (b) {
      drawFrame(b, 1);
    } else {
      const near = nearest(Math.round(pos));
      if (near) {
        drawFrame(near, 1);
      } else if (lastImage) {
        // Keep the last good image on screen instead of flashing empty.
        drawFrame(lastImage, 1);
      } else {
        return false;
      }
    }

    const hueIndex = t < 0.5 ? i0 : i1;
    const hueImage = t < 0.5 ? a : b;
    if (hueImage && hueIndex !== lastHueIndex) {
      lastHueIndex = hueIndex;
      publishHue(hueImage);
    }

    lastPosition = pos;
    return true;
  };

  const sizeCanvas = () => {
    if (!canvas || !initialized || cancelled) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.15);
    const cw = Math.round(canvas.clientWidth * dpr);
    const ch = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== cw) canvas.width = cw;
    if (canvas.height !== ch) canvas.height = ch;
    lastPosition = -1;
    renderAt(displayPosition, true);
  };

  const loadFrame = (index: number): Promise<HTMLImageElement> => {
    const cached = cache[index];
    if (cached) return Promise.resolve(cached);
    const pending = inFlight.get(index);
    if (pending) return pending;

    const promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.src = source(index);

      const settle = () => {
        if (cancelled) {
          reject(new Error("frame sequence destroyed"));
          return;
        }
        cache[index] = img;
        loadedCount += 1;
        onLoadProgress?.(loadedCount / FRAME_COUNT);
        if (!ready && index === 0) {
          ready = true;
          onReady?.();
        }
        // If the playhead is already near this frame, allow the next rAF to
        // redraw with the newly decoded image.
        if (Math.abs(index - Math.round(displayPosition)) <= 3) lastPosition = -1;
        resolve(img);
      };

      img.onload = () => {
        // Decode off the draw path so the first canvas paint never stalls.
        if (typeof img.decode === "function") {
          img.decode().then(settle, settle);
        } else {
          settle();
        }
      };
      img.onerror = () => reject(new Error(`frame ${index} failed`));
    });

    inFlight.set(index, promise);
    promise.then(
      () => inFlight.delete(index),
      () => inFlight.delete(index)
    );
    return promise;
  };

  /** Load a list with bounded concurrency so priority + lookahead don't flood. */
  const loadBatch = async (
    indices: number[],
    concurrency: number,
    shouldStop?: () => boolean
  ): Promise<void> => {
    let cursor = 0;
    const worker = async (): Promise<void> => {
      while (cursor < indices.length && !cancelled && !shouldStop?.()) {
        const index = indices[cursor++];
        await loadFrame(index).catch(() => null);
      }
    };
    const count = Math.min(concurrency, indices.length);
    const workers: Promise<void>[] = [];
    for (let i = 0; i < count; i++) workers.push(worker());
    await Promise.all(workers);
  };

  /**
   * Load a window around the playhead, biased in the direction the user is
   * scrolling. Called from the render loop; throttled and single-flight.
   */
  const requestWindow = (position: number): void => {
    const center = Math.round(position);
    if (windowLoading) {
      pendingWindowCenter = center;
      return;
    }
    const now = performance.now();
    if (Math.abs(center - lastWindowCenter) < 3 && now - lastWindowAt < 120) return;

    const direction = center >= lastWindowCenter ? 1 : -1;
    lastWindowCenter = center;
    lastWindowAt = now;

    const order: number[] = [];
    // Ahead of the playhead first — this is what the user is about to see.
    for (let d = 0; d <= 20; d++) {
      const index = center + d * direction;
      if (index >= 0 && index < FRAME_COUNT && !cache[index]) order.push(index);
    }
    // A smaller cushion behind, for when the user reverses direction.
    for (let d = 1; d <= 8; d++) {
      const index = center - d * direction;
      if (index >= 0 && index < FRAME_COUNT && !cache[index]) order.push(index);
    }
    if (!order.length) return;

    windowLoading = true;
    void loadBatch(order, 6, () => pendingWindowCenter !== null).finally(() => {
      windowLoading = false;
      if (cancelled) return;
      if (pendingWindowCenter !== null) {
        const next = pendingWindowCenter;
        pendingWindowCenter = null;
        requestWindow(next);
      }
    });
  };

  const preloadFrames = async (indices?: number[]): Promise<void> => {
    if (reduced) return;
    const priority: number[] =
      indices && indices.length > 0 ? indices : buildPriorityIndices();
    await loadBatch(priority, 5);
    if (cancelled) return;

    const remaining: number[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      if (!cache[i] && !inFlight.has(i)) remaining.push(i);
    }
    let cursor = 0;
    const hasIdle = typeof globalThis.requestIdleCallback === "function";
    const schedule = (fn: () => void) => {
      if (hasIdle) globalThis.requestIdleCallback(fn, { timeout: 1600 });
      else globalThis.setTimeout(fn, 180);
    };
    const nextBatch = (): void => {
      if (cancelled || cursor >= remaining.length) return;
      // While the user is scrolling, bandwidth belongs to the lookahead
      // window — idle top-ups only run once the wheel has been quiet.
      if (performance.now() - lastActivityAt < 450) {
        globalThis.setTimeout(nextBatch, 220);
        return;
      }
      const batch = remaining.slice(cursor, cursor + 3);
      cursor += 3;
      void loadBatch(batch, 3).finally(() => {
        if (cancelled) return;
        schedule(nextBatch);
      });
    };
    nextBatch();
  };

  const buildPriorityIndices = (): number[] => {
    const indices: number[] = [0];
    for (let i = 8; i < FRAME_COUNT; i += 8) indices.push(i);
    indices.push(FRAME_COUNT - 1);
    return indices;
  };

  const renderFrame = (index: number): boolean => {
    return renderAt(index, true);
  };

  const setProgress = (progress: number): void => {
    displayPosition = clampPosition(progress);
    lastPosition = -1;
    renderAt(displayPosition, true);
  };

  const loop = (now: number) => {
    if (cancelled) return;
    const target = clampPosition(getProgress());
    const dt = lastTime ? Math.min(64, now - lastTime) : 16.67;
    lastTime = now;
    if (Math.abs(target - displayPosition) > 0.01) lastActivityAt = now;

    // Frame-rate independent easing. Enough inertia to hide scroll jitter,
    // little enough that the film still feels attached to the wheel.
    const k = 1 - Math.pow(1 - 0.34, dt / 16.67);
    displayPosition += (target - displayPosition) * k;
    if (Math.abs(target - displayPosition) < 0.002) displayPosition = target;

    renderAt(displayPosition);
    requestWindow(displayPosition);
    rafId = window.requestAnimationFrame(loop);
  };

  const initializeFrameSequence = (): void => {
    initialized = true;
    cancelled = false;
    displayPosition = clampPosition(getProgress());
    lastWindowCenter = Math.round(displayPosition);
    sizeCanvas();
    resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sizeCanvas) : null;
    if (resizeObserver && canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    if (reduced) {
      loadFrame(0)
        .then(() => {
          if (cancelled) return;
          ready = true;
          onReady?.();
          renderFrame(0);
        })
        .catch(() => {
          if (!cancelled) onReady?.();
        });
      return;
    }

    loadFrame(0)
      .then(() => {
        if (cancelled) return;
        lastPosition = -1;
        renderAt(displayPosition, true);
      })
      .catch(() => {
        if (!cancelled) onReady?.();
      });

    preloadFrames();
    rafId = window.requestAnimationFrame(loop);
  };

  const destroyFrameSequence = (): void => {
    cancelled = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    resizeObserver?.disconnect();
    resizeObserver = null;
    cache.fill(null);
    inFlight.clear();
    lastImage = null;
    lastPosition = -1;
    lastHueIndex = -1;
    initialized = false;
  };

  const isReady = (): boolean => ready;

  return {
    initializeFrameSequence,
    loadFrame,
    preloadFrames,
    renderFrame,
    setProgress,
    destroyFrameSequence,
    isReady,
  };
}
