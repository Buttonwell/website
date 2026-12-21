import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";
import { domain } from "./astro.config.mjs";

export default Alchemy.Stack(
  "buttonwell",
  {
    providers: Cloudflare.providers(),
    // Keep upgrades isolated from the account's shared state store.
    state: Cloudflare.state({ workerName: "buttonwell-state-store" }),
  },
  Effect.gen(function* () {
    const { stage } = yield* Alchemy.Stack;
    if (stage !== "prod") {
      return yield* Effect.die(new Error("Use npm run deploy for production or npm run dev locally."));
    }

    const zone = Cloudflare.Zone.Zone.lookup({ name: domain });
    yield* Cloudflare.Zone.Setting("AlwaysUseHttps", {
      zoneId: zone.zoneId,
      settingId: "always_use_https",
      value: "on",
    });

    const site = yield* Cloudflare.Worker("Site", {
      name: "buttonwell",
      assets: { directory: "./dist" },
      workersDev: false,
      domain: { name: domain, redirects: [`www.${domain}`] },
    }).pipe(Alchemy.RemovalPolicy.protect());

    return { url: site.url };
  }),
);
