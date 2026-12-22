import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { externalLinkProps } from "../lib/links";
import { featured } from "../lib/projects";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Github } from "./Icons";
import { SectionHead } from "./SectionHead";
import { Status } from "./Status";

function BrowserFrame({
  project,
  priority,
}: {
  project: (typeof featured)[number];
  priority: boolean;
}) {
  if (!project.screenshot) return null;
  const host = project.links.live ? new URL(project.links.live).host : "android build";
  const base = project.screenshot.replace(/\.webp$/, "");
  const hasVariants = base !== project.screenshot;

  return (
    <figure className="browser">
      <div className="browser__bar">
        <span className="browser__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">{host}</span>
        <ArrowUpRight className="browser__mark" />
      </div>
      <img
        src={project.screenshot}
        srcSet={
          hasVariants
            ? `${base}-720.webp 720w, ${base}-1080.webp 1080w, ${project.screenshot} 1440w`
            : undefined
        }
        sizes={hasVariants ? "(min-width: 1100px) 600px, (min-width: 760px) 52vw, 88vw" : undefined}
        alt={project.screenshotAlt ?? `${project.name} screenshot`}
        width={1440}
        height={900}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </figure>
  );
}

function PhoneFrame({ project }: { project: (typeof featured)[number] }) {
  if (!project.screenshotPhone) return null;
  return (
    <figure className="phone">
      <span className="phone__speaker" aria-hidden="true" />
      <img
        src={project.screenshotPhone}
        alt={project.screenshotPhoneAlt ?? `${project.name} on Android`}
        width={390}
        height={844}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function PythonCover() {
  return (
    <div
      className="python-cover"
      role="img"
      aria-label="Python Learn App terminal cover"
      data-tilt
    >
      <div className="python-cover__top">
        <span>python-learn-app</span>
        <span>APK · 5.5 MB</span>
      </div>
      <pre className="python-cover__code">
        <code>
          <span className="tok-key">print</span>(<span className="tok-str">"Hello, world!"</span>)
          {"\n\n"}
          <span className="tok-key">for</span> chapter <span className="tok-key">in</span> course:
          {"\n    "}
          <span className="tok-key">if</span> chapter.done:
          {"\n        "}
          xp += chapter.reward
          {"\n\n"}
          <span className="tok-com"># runs offline · Pyodide in the browser</span>
        </code>
      </pre>
      <div className="python-cover__foot">
        <span>23 chapters</span>
        <span>Android APK</span>
        <span>Offline</span>
      </div>
    </div>
  );
}

function railStart(node: HTMLDivElement) {
  const padding = parseFloat(window.getComputedStyle(node).paddingLeft) || 0;
  return node.getBoundingClientRect().left + padding;
}

function nearestCard(node: HTMLDivElement, cards: HTMLElement[]) {
  const left = railStart(node);
  let closest = 0;
  let distance = Infinity;
  cards.forEach((card, index) => {
    const next = Math.abs(card.getBoundingClientRect().left - left);
    if (next < distance) {
      distance = next;
      closest = index;
    }
  });
  return closest;
}

export function FeaturedWork() {
  const rail = useRef<HTMLDivElement>(null);
  const barFill = useRef<HTMLSpanElement>(null);
  const drag = useRef({ active: false, moved: false, pointerId: -1, startX: 0, startLeft: 0 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = Array.from(node.children) as HTMLElement[];
      if (cards.length === 0) return;
      setActive(nearestCard(node, cards));
      const max = node.scrollWidth - node.clientWidth;
      const ratio = max > 0 ? Math.min(1, Math.max(0, node.scrollLeft / max)) : 1;
      const base = 1 / cards.length;
      const fill = base + (1 - base) * ratio;
      if (barFill.current) barFill.current.style.transform = `scaleX(${fill})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    node.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToIndex = (index: number) => {
    const node = rail.current;
    if (!node) return;
    const cards = Array.from(node.children) as HTMLElement[];
    const target = cards[Math.min(cards.length - 1, Math.max(0, index))];
    if (!target) return;
    node.scrollTo({
      left: node.scrollLeft + target.getBoundingClientRect().left - railStart(node),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const go = (direction: number) => scrollToIndex(active + direction);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(featured.length - 1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const node = rail.current;
    if (!node || event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      active: true,
      moved: false,
      pointerId: event.pointerId,
      startX: event.clientX,
      startLeft: node.scrollLeft,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = rail.current;
    const state = drag.current;
    if (!node || !state.active || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(dx) < 6) return;
      state.moved = true;
      node.classList.add("is-dragging");
      try {
        node.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is optional; dragging still works without it.
      }
    }
    event.preventDefault();
    node.scrollLeft = state.startLeft - dx;
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    const node = rail.current;
    const state = drag.current;
    if (!node || !state.active || state.pointerId !== event.pointerId) return;
    state.active = false;
    if (!state.moved) return;
    node.classList.remove("is-dragging");
    if (node.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
    const cards = Array.from(node.children) as HTMLElement[];
    scrollToIndex(nearestCard(node, cards));
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <section id="work" className="section featured panel--blue">
      <div className="container">
        <SectionHead
          title="Four projects, in depth."
          lede="The work I would put in front of a hiring manager first: two production web apps, one offline Android course, and one interactive 3D field guide."
          meta="Selected work · 01–04"
        />

        <div className="rail-head">
          <p className="rail-head__hint">
            <span className="mono">Case files</span> — drag, swipe, or use the arrows.
          </p>
          <div className="rail-controls">
            <span className="rail-count" aria-hidden="true" key={active}>
              {String(active + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => go(-1)} disabled={active === 0} aria-label="Previous project">
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={active === featured.length - 1}
              aria-label="Next project"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      <div
        className="case-rail"
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label="Featured projects — scroll, drag, or use the previous and next buttons"
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {featured.map((project, index) => {
          const primary = project.links.live ?? project.links.code;
          return (
            <article
              className="case-card"
              id={`featured-${project.id}`}
              key={project.id}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <div
                className="case-card__visual"
                data-index={String(index + 1).padStart(2, "0")}
              >
                {project.theme === "python" ? (
                  <PythonCover />
                ) : (
                  <a
                    className="case-card__shot-link"
                    href={primary}
                    {...externalLinkProps(primary ?? "")}
                    aria-label={`${project.name} — open ${new URL(primary ?? "").host}`}
                    data-tilt
                  >
                    <BrowserFrame project={project} priority={index === 0} />
                    <PhoneFrame project={project} />
                  </a>
                )}
              </div>

              <div className="case-card__body">
                <div className="case-card__topline">
                  <span className="case-card__index">
                    {String(index + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                  </span>
                  <Status status={project.status} />
                </div>

                <p className="case-card__category">{project.category}</p>
                <h3>
                  {primary ? (
                    <a href={primary} {...externalLinkProps(primary)}>
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="case-card__summary">{project.summary}</p>

                <div className="case-card__brief">
                  <p className="mono">The problem</p>
                  <p>{project.problem}</p>
                </div>

                <div className="case-card__built">
                  <p className="mono">What I built</p>
                  <ul>
                    {project.built.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <ul className="case-card__proof" aria-label="Project facts">
                  {project.proof.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <ul className="case-card__stack" aria-label="Technology">
                  {project.stack.map((item) => (
                    <li className="tag" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="case-card__links">
                  {project.links.live ? (
                    <a className="text-link" href={project.links.live} {...externalLinkProps(project.links.live)}>
                      Live site <ArrowUpRight />
                    </a>
                  ) : null}
                  {project.links.code ? (
                    <a className="text-link" href={project.links.code} {...externalLinkProps(project.links.code)}>
                      Source <Github />
                    </a>
                  ) : null}
                  {project.links.release ? (
                    <a className="text-link" href={project.links.release} {...externalLinkProps(project.links.release)}>
                      Release <Download />
                    </a>
                  ) : null}
                </div>

                <details className="case-card__details">
                  <summary>Role &amp; notes</summary>
                  <p>{project.role}</p>
                  {project.disclosure ? <p>{project.disclosure}</p> : null}
                </details>
              </div>
            </article>
          );
        })}
      </div>

      <div className="container">
        <div className="rail-bar" aria-hidden="true">
          <span
            ref={barFill}
            style={{ transform: `scaleX(${1 / featured.length})` }}
          />
        </div>
      </div>
    </section>
  );
}
