import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // keep your existing setting
    server: { entry: "server" },

    // NEW: build a static SPA with a home page for shared hosting
    spa: {
      enabled: true,
      prerender: {
        outputPath: "/index",
        crawlLinks: true,
      },
    },
  },
});