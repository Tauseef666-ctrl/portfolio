import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Publish the JSON snapshots alongside the site, without duplicating them in public/. */
function copyData(): Plugin {
  return {
    name: "copy-data-snapshots",
    apply: "build",
    async closeBundle() {
      const target = resolve(process.cwd(), "dist/data");
      await mkdir(target, { recursive: true });
      await Promise.all(
        ["projects.json", "github.json"].map((file) =>
          copyFile(resolve(process.cwd(), "data", file), resolve(target, file)),
        ),
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copyData()],
  base: "./",
});
