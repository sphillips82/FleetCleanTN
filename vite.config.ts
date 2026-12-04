import { execFileSync } from "node:child_process";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "prerender-production-pages",
      apply: "build",
      writeBundle: {
        order: "post",
        handler() {
          // Run after Vite writes the HTML shell, including when the host invokes Vite directly.
          execFileSync(process.execPath, ["prerender.mjs"], { stdio: "inherit" });
        },
      },
    },
  ],
  base: "/", // add this
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
});
