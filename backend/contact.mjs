// The site's contact endpoint. A visitor's message is stored in the D1
// database bound as DB, table shipsite_contact_messages, in the shape the
// owner's Studio inbox reads: id "msg_" + 16 lowercase hex, the page the
// message was sent from, a JSON payload and an ISO created_at.

const MAX_MESSAGE = 4000;
const MAX_EMAIL = 200;
const RATE_LIMIT = 5;

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function randomId() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return "msg_" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function clientKey(request, env) {
  const qa = request.headers.get("x-shipsite-qa-visit");
  if (qa) return "qa:" + qa;
  const ip = request.headers.get("cf-connecting-ip");
  if (ip) return "ip:" + ip;
  return "anon:" + (env.SHIPSITE_ENVIRONMENT || "unknown");
}

export async function handleContact(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/_site/contact" && url.pathname !== "/api/contact") return null;
  if (request.method !== "POST") {
    return json({ ok: false, error: "method_not_allowed" }, 405);
  }
  if (!env.DB || typeof env.DB.prepare !== "function") {
    return json({ ok: false, error: "storage_unavailable" }, 503);
  }

  let body = {};
  try {
    const text = await request.text();
    body = text ? JSON.parse(text) : {};
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }
  if (!body || typeof body !== "object") {
    return json({ ok: false, error: "invalid_payload" }, 400);
  }

  const email = String(body.email || "").trim().slice(0, MAX_EMAIL);
  const message = String(body.message || "").trim().slice(0, MAX_MESSAGE);
  const name = String(body.name || "").trim().slice(0, 120);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "email_required" }, 400);
  }
  if (!message) {
    return json({ ok: false, error: "message_required" }, 400);
  }

  const key = clientKey(request, env);
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  try {
    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS n FROM shipsite_contact_messages WHERE visitor_key = ? AND created_at > ?",
    ).bind(key, since).first();
    if (recent && Number(recent.n || 0) >= RATE_LIMIT) {
      return json({ ok: false, error: "rate_limited" }, 429);
    }
  } catch {
    // The rate limit never blocks a message that can be stored.
  }

  const id = randomId();
  const path = String(body.path || url.pathname).slice(0, 200);
  const payload = JSON.stringify({ name, email, message, path });
  try {
    await env.DB.prepare(
      "INSERT INTO shipsite_contact_messages (id, path, payload, visitor_key, created_at) VALUES (?, ?, ?, ?, ?)",
    ).bind(id, path, payload, key, new Date().toISOString()).run();
  } catch (error) {
    console.error("contact-store-failed", error && error.message ? error.message : error);
    return json({ ok: false, error: "storage_failed" }, 500);
  }

  return json({ ok: true, id }, 200);
}
