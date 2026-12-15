import { createFileRoute } from "@tanstack/react-router";
import { handleLock } from "@/lib/meta-lock-handler";

// Same key-protected handler, mounted under /api/public/* so EazAir can reach
// it on the published site (site auth is bypassed here; the x-api-key check is
// the security boundary).
// POST and OPTIONS answer; every other method gets 405 from the same handler.
export const Route = createFileRoute("/api/public/meta/lock")({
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
