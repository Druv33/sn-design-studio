// @ts-ignore — provided natively by Cloudflare Workers runtime
import { env as cfWorkersEnv } from "cloudflare:workers";

/**
 * Cloudflare D1 + Web Crypto HMAC Session handler for SN Interior Studio's
 * moderated Client Review System.
 *
 * Security guarantees:
 * - Public GET /api/reviews returns ONLY status = 'approved'.
 * - Public POST /api/reviews ALWAYS forces status = 'pending'.
 * - Admin routes require a valid HMAC-SHA256 HttpOnly cookie signed with ADMIN_PASSWORD.
 */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface WorkerEnv {
  DB?: D1Database;
  ADMIN_PASSWORD?: string;
}

const SESSION_COOKIE = "sn_reviews_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

const CREATE_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS client_reviews (
  id TEXT PRIMARY KEY,
  client_name TEXT NOT NULL,
  location_or_project TEXT,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
)`;

const CREATE_IDX_SQL = `
CREATE INDEX IF NOT EXISTS idx_client_reviews_status_created
ON client_reviews (status, created_at DESC)
`;

function json(data: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

async function ensureSchema(db: D1Database): Promise<void> {
  await db.prepare(CREATE_TABLE_SQL).run();
  await db.prepare(CREATE_IDX_SQL).run();
}

function getCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function signPayload(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(`sn-reviews-v1:${secret}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return toHex(sig);
}

async function createSessionToken(secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${exp}`;
  const sig = await signPayload(payload, secret);
  return `${payload}.${sig}`;
}

async function verifyAdminSession(request: Request, secret: string | undefined): Promise<boolean> {
  if (!secret || secret.trim().length < 4) return false;
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, sig] = parts;
  if (role !== "admin" || !expStr || !sig) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expectedSig = await signPayload(`${role}.${expStr}`, secret);
  return timingSafeEqual(sig, expectedSig);
}


async function resolveWorkerEnv(rawEnv: unknown, request: Request): Promise<WorkerEnv> {
  const candidates: Array<Partial<WorkerEnv> | undefined> = [];

  if (rawEnv && typeof rawEnv === "object") {
    candidates.push(rawEnv as Partial<WorkerEnv>);
  }

  // Nitro v3 / TanStack Start on Cloudflare Workers exposes D1/KV/R2 bindings via static `cloudflare:workers` env
  try {
    if (cfWorkersEnv && typeof cfWorkersEnv === "object") {
      candidates.push(cfWorkersEnv as Partial<WorkerEnv>);
    }
  } catch {
    // Ignore outside Cloudflare workerd runtime
  }

  // Nitro / h3 request runtime context fallback
  const reqAny = request as unknown as {
    runtime?: { cloudflare?: { env?: Partial<WorkerEnv> } };
    context?: { cloudflare?: { env?: Partial<WorkerEnv> } };
    cf?: { env?: Partial<WorkerEnv> };
  };
  if (reqAny?.runtime?.cloudflare?.env) candidates.push(reqAny.runtime.cloudflare.env);
  if (reqAny?.context?.cloudflare?.env) candidates.push(reqAny.context.cloudflare.env);
  if (reqAny?.cf?.env) candidates.push(reqAny.cf.env);

  // globalThis fallbacks (Nitro unenv / Cloudflare polyfills)
  const g = globalThis as unknown as {
    __env__?: Partial<WorkerEnv>;
    env?: Partial<WorkerEnv>;
    __cf_env__?: Partial<WorkerEnv>;
    DB?: D1Database;
    process?: { env?: Partial<WorkerEnv> };
  };
  if (g.__env__) candidates.push(g.__env__);
  if (g.__cf_env__) candidates.push(g.__cf_env__);
  if (g.env) candidates.push(g.env);
  if (g.process?.env) candidates.push(g.process.env);
  if (g.DB) candidates.push({ DB: g.DB });

  let db: D1Database | undefined;
  let adminPassword: string | undefined;

  for (const c of candidates) {
    if (!c) continue;
    if (!db && c.DB && typeof c.DB.prepare === "function") {
      db = c.DB;
    }
    if (!adminPassword && typeof c.ADMIN_PASSWORD === "string" && c.ADMIN_PASSWORD.trim()) {
      adminPassword = c.ADMIN_PASSWORD.trim();
    }
  }

  return { DB: db, ADMIN_PASSWORD: adminPassword };
}

export async function handleReviewsApi(request: Request, rawEnv: unknown): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  if (!path.startsWith("/api/reviews") && !path.startsWith("/api/admin/reviews")) {
    return null;
  }

  const env = await resolveWorkerEnv(rawEnv, request);
  const db = env.DB;
  const adminPassword = env.ADMIN_PASSWORD?.trim();
  const isSecure = url.protocol === "https:";
  const cookieAttrs = `Path=/; HttpOnly; SameSite=Strict${isSecure ? "; Secure" : ""}`;

  try {
    // 1. PUBLIC GET /api/reviews — Approved reviews only
    if (path === "/api/reviews" && request.method === "GET") {
      if (!db) {
        return json({ reviews: [], configured: false }, 200);
      }
      await ensureSchema(db);
      const { results } = await db
        .prepare(
          `SELECT id, client_name, location_or_project, rating, review_text, status, created_at
           FROM client_reviews
           WHERE status = 'approved'
           ORDER BY created_at DESC
           LIMIT 50`,
        )
        .all();
      return json({ reviews: results ?? [], configured: true }, 200);
    }

    // 2. PUBLIC POST /api/reviews — Always forces status = 'pending'
    if (path === "/api/reviews" && request.method === "POST") {
      if (!db) {
        return json(
          { ok: false, error: "Review database is not configured yet. Please contact the studio." },
          503,
        );
      }
      const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
      if (!body) {
        return json({ ok: false, error: "Invalid request body." }, 400);
      }
      const clientName = typeof body.client_name === "string" ? body.client_name.trim() : "";
      const locationOrProject =
        typeof body.location_or_project === "string" && body.location_or_project.trim().length > 0
          ? body.location_or_project.trim().slice(0, 120)
          : null;
      const rating = Number(body.rating);
      const reviewText = typeof body.review_text === "string" ? body.review_text.trim() : "";

      if (clientName.length < 2 || clientName.length > 80) {
        return json({ ok: false, error: "Please enter your name (2–80 characters)." }, 400);
      }
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return json({ ok: false, error: "Please select a star rating from 1 to 5." }, 400);
      }
      if (reviewText.length < 5 || reviewText.length > 1500) {
        return json(
          { ok: false, error: "Please share a few words about your experience (5–1500 characters)." },
          400,
        );
      }

      await ensureSchema(db);
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      await db
        .prepare(
          `INSERT INTO client_reviews (id, client_name, location_or_project, rating, review_text, status, created_at)
           VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
        )
        .bind(id, clientName, locationOrProject, rating, reviewText, createdAt)
        .run();

      return json({ ok: true, id }, 201);
    }

    // 3. ADMIN POST /api/admin/reviews/login
    if (path === "/api/admin/reviews/login" && request.method === "POST") {
      if (!adminPassword) {
        return json(
          {
            ok: false,
            error: "ADMIN_PASSWORD is not configured in Cloudflare Worker settings yet.",
          },
          503,
        );
      }
      const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
      const input = typeof body?.password === "string" ? body.password.trim() : "";
      if (!input || !timingSafeEqual(input, adminPassword)) {
        return json({ ok: false, error: "Incorrect password. Please try again." }, 401);
      }
      const token = await createSessionToken(adminPassword);
      return json(
        { ok: true },
        200,
        { "set-cookie": `${SESSION_COOKIE}=${encodeURIComponent(token)}; Max-Age=${SESSION_TTL_SECONDS}; ${cookieAttrs}` },
      );
    }

    // 4. ADMIN POST /api/admin/reviews/logout
    if (path === "/api/admin/reviews/logout" && request.method === "POST") {
      return json(
        { ok: true },
        200,
        { "set-cookie": `${SESSION_COOKIE}=; Max-Age=0; ${cookieAttrs}` },
      );
    }

    // All remaining /api/admin/reviews* routes require valid admin session
    const authed = await verifyAdminSession(request, adminPassword);
    if (!authed) {
      return json({ authenticated: false, error: "Unauthorized" }, 401);
    }

    // 5. ADMIN GET /api/admin/reviews
    if (path === "/api/admin/reviews" && request.method === "GET") {
      if (!db) {
        return json({
          authenticated: true,
          configured: false,
          reviews: [],
          counts: { pending: 0, approved: 0, rejected: 0 },
        });
      }
      await ensureSchema(db);
      const { results } = await db
        .prepare(
          `SELECT id, client_name, location_or_project, rating, review_text, status, created_at
           FROM client_reviews
           ORDER BY created_at DESC`,
        )
        .all<{ status: string }>();

      const rows = results ?? [];
      const counts = { pending: 0, approved: 0, rejected: 0 };
      for (const r of rows) {
        if (r.status === "pending") counts.pending++;
        else if (r.status === "approved") counts.approved++;
        else if (r.status === "rejected") counts.rejected++;
      }
      return json({ authenticated: true, configured: true, reviews: rows, counts });
    }

    // 6. ADMIN PATCH / DELETE /api/admin/reviews/:id
    const match = path.match(/^\/api\/admin\/reviews\/([a-zA-Z0-9-]+)$/);
    if (match) {
      if (!db) {
        return json({ ok: false, error: "D1 database binding (DB) is not configured." }, 503);
      }
      const reviewId = match[1];
      await ensureSchema(db);

      if (request.method === "PATCH") {
        const body = (await request.json().catch(() => null)) as { status?: unknown } | null;
        const nextStatus = typeof body?.status === "string" ? body.status : "";
        if (nextStatus !== "pending" && nextStatus !== "approved" && nextStatus !== "rejected") {
          return json({ ok: false, error: "Invalid review status." }, 400);
        }
        await db
          .prepare(`UPDATE client_reviews SET status = ? WHERE id = ?`)
          .bind(nextStatus, reviewId)
          .run();
        return json({ ok: true });
      }

      if (request.method === "DELETE") {
        await db.prepare(`DELETE FROM client_reviews WHERE id = ?`).bind(reviewId).run();
        return json({ ok: true });
      }
    }

    return json({ ok: false, error: "Method not allowed" }, 405);
  } catch (err) {
    console.error("Reviews API error:", err);
    return json({ ok: false, error: "Internal server error." }, 500);
  }
}
