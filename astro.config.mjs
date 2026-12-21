// @ts-check
import { defineConfig } from "astro/config";

export const domain = "buttonwell.net";

export default defineConfig({
  site: `https://${domain}`,
});
