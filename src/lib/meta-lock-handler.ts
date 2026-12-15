/**
 * POST /api/meta/lock: the fresh price check EazAir calls when a traveller
 * clicks Book on Faresdream's row. See meta-lock.server.ts for what the
 * check does.
 *
 * - x-api-key must match META_SEARCH_API_KEY (constant-time compare), else 401.
 * - POST and OPTIONS only; anything else is 405.
 * - Bad JSON is 400, a body that fails the schema is 422.
 * - cache-control: no-store on every answer.
 *
 * The request logic is pure (no path aliases) so it can be unit tested; the
 * route files pass in the key and the lock runner.
 *
 * Ported to Faresdream from Way4Fly / Flyingscanner, 15 Dec 2026.
 */
import { timingSafeEqual } from "./meta-pricing-rule.ts";
import { metaLockSchema, type MetaLockInput, type MetaLockOutcome } from "./meta-lock-match.ts";

const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type, x-api-key",
  "access-control-max-age": "86400",
};

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...CORS_HEADERS,
      ...extra,
    },
  });

export type LockRunner = (input: MetaLockInput) => Promise<MetaLockOutcome>;

export async function respondLock(
  request: Request,
  expectedKey: string | undefined,
  runLock: LockRunner,
): Promise<Response> {
  const method = request.method.toUpperCase();
  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...CORS_HEADERS, "cache-control": "no-store" },
    });
  }
  if (method !== "POST") {
    return json({ error: "method_not_allowed" }, 405, { allow: "POST, OPTIONS" });
  }

  const provided = (request.headers.get("x-api-key") ?? "").trim();
  if (!expectedKey || !provided || !timingSafeEqual(provided, expectedKey)) {
    return json({ error: "unauthorized" }, 401);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const parsed = metaLockSchema.safeParse(payload);
  if (!parsed.success) {
    return json({ error: "invalid_request", details: parsed.error.flatten() }, 422);
  }

  try {
    const outcome = await runLock(parsed.data);
    return json(outcome.body, outcome.status);
  } catch (error) {
    console.error("[meta-lock] failed", error);
    return json({ error: "lock_failed" }, 502);
  }
}

/** The handler both route files mount. */
export const handleLock = async ({ request }: { request: Request }) =>
  respondLock(request, process.env["META_SEARCH_API_KEY"]?.trim(), async (input) => {
    const { runMetaLock } = await import("./meta-lock.server.ts");
    return runMetaLock(input);
  });
