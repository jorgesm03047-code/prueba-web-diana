import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "prueba-web-diana",
    compatibilityDate: "2026-12-16",
    assets: {
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});

