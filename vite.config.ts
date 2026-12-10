import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";
import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    // Pages are built once at deploy time and served from Static Assets, as
    // they were on Vercel. Page content only changes on the next deployment.
    vinext({
      cache: { cdn: staticAssetsAdapter() },
      prerender: true,
    }),
    cloudflare({
      viteEnvironment: {
        childEnvironments: ["ssr"],
        name: "rsc",
      },
    }),
  ],
});
