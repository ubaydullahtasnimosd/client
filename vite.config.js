import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const GZIP_EXTENSIONS = new Set([".js", ".css", ".html", ".svg", ".json", ".txt", ".xml"]);

/**
 * Generates pre-compressed .gz assets in dist/ after build using Node's built-in zlib.
 */
function gzipStaticAssets() {
  let outDir = "dist";
  return {
    name: "gzip-static-assets",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (!fs.existsSync(outDir)) return;
      const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(fullPath);
          } else if (GZIP_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
            const raw = fs.readFileSync(fullPath);
            if (raw.length > 1024) {
              fs.writeFileSync(`${fullPath}.gz`, zlib.gzipSync(raw, { level: 9 }));
            }
          }
        }
      };
      walk(outDir);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), gzipStaticAssets()],
  build: {
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "query-vendor": ["@tanstack/react-query", "axios"],
          "icons-vendor": ["react-icons", "@heroicons/react"],
        },
      },
    },
  },
});
