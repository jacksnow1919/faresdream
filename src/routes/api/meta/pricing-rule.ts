import { createFileRoute } from "@tanstack/react-router";
import { handlePricingRule } from "@/lib/meta-pricing-rule";

// GET and OPTIONS answer; every other method gets 405 from the same handler.
export const Route = createFileRoute("/api/meta/pricing-rule")({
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
