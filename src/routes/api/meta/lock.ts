import { createFileRoute } from "@tanstack/react-router";
import { handleLock } from "@/lib/meta-lock-handler";

// POST and OPTIONS answer; every other method gets 405 from the same handler.
// Nothing calls this until EazAir switches Faresdream on.
export const Route = createFileRoute("/api/meta/lock")({
  server: {
    handlers: {
      POST: handleLock,
      OPTIONS: handleLock,
      GET: handleLock,
      PUT: handleLock,
      PATCH: handleLock,
      DELETE: handleLock,
    },
  },
});
