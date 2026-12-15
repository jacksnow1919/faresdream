import { createFileRoute } from "@tanstack/react-router";
import { handlePricingRule } from "@/lib/meta-pricing-rule";

// Same key-protected handler, mounted under /api/public/* so EazAir can reach
// it on the published site (site auth is bypassed here; the x-api-key check is
// the security boundary).
// GET and OPTIONS answer; every other method gets 405 from the same handler.
export const Route = createFileRoute("/api/public/meta/pricing-rule")({
  server: {
    handlers: {
      GET: handlePricingRule,
      OPTIONS: handlePricingRule,
      POST: handlePricingRule,
      PUT: handlePricingRule,
      PATCH: handlePricingRule,
      DELETE: handlePricingRule,
    },
  },
});
