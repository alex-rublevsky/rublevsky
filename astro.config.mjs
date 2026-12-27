// @ts-check
import { defineConfig, fontProviders, svgoOptimizer } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://rublevsky.com",
  output: "static",
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Overused Grotesk",
      cssVariable: "--font-overused-grotesk",
      options: {
        variants: [
          {
            weight: "300 900",
            style: "normal",
            src: ["./src/assets/fonts/OverusedGrotesk.woff2"],
          },
        ],
      },
    },
  ],
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
  build: {
    concurrency: 1,
  },
  trailingSlash: "always",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },

  // TODO: update
  // image: {
  //   domains: ["s3.twcstorage.ru"],
  // },
  //   security: {
  //   allowedDomains: [{ hostname: "bfloor.ru", protocol: "https" }],
  // },
  integrations: [sitemap(), icon()],
  experimental: {
    incrementalBuild: true,
    svgOptimizer: svgoOptimizer(),
    clientPrerender: true,
  },
});
