// Runs once when the Node.js server process boots (including in the
// standalone Docker image) — this is where we sync the Postgres schema.
//
// Payload normally does this itself in dev via its db adapter's connect()
// (gated on NODE_ENV !== "production"), or via `payload migrate` in prod.
// The CLI's config loader is broken here: `payload migrate` / `migrate:create`
// crash with "Illegal constructor" (undici's CacheStorage symbol gets
// double-instantiated under tsx's require transform) — reproduced on both
// Windows/Node 26 and Linux/Node 22, so it's not this machine, it's the
// tsx+undici combination payload's CLI depends on.
//
// Next.js's own bundler (unlike tsx) compiles payload.config.ts without
// that problem — proven every time `next dev`/`next build` already use it.
// So instead of the CLI, we call the same schema-push drizzle-kit uses,
// through that already-working path, explicitly, once, at boot.
//
// ponytail: this is a schema push, not reviewable migration files — fine for
// a solo-maintained, pre-launch project's first deploy (empty DB, nothing to
// lose). If a future field change ever reports possible data loss, the push
// below would hang waiting on a prompt with no stdin to answer it (Docker
// runs detached) — upgrade to real `payload migrate` + checked-in migration
// files once the upstream tsx/undici bug is fixed, or generate migrations
// from a machine/Node version where the CLI works.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (process.env.NODE_ENV !== "production") return;

  const { getPayload } = await import("payload");
  const { pushDevSchema } = await import("@payloadcms/drizzle");
  const { default: config } = await import("@payload-config");

  const payload = await getPayload({ config });
  await pushDevSchema(payload.db as Parameters<typeof pushDevSchema>[0]);
}
