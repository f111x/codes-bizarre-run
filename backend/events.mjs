// The site's event stream. The site is aggregate-only: a client sends a
// single {name, path, props} with no session id, and the Worker answers ok
// without storing or forwarding identifiers. This site has no accounts and
// no paid plan, so the stream only ever receives task and funnel events from
// the codes table and the contact form.

export async function handleSiteEvents(request, env) {
  const url = new URL(request.url);
  if (url.pathname !== "/api/_site/events") return null;

  if (request.method === "GET") {
    // A visitor who opens the address gets a page, not raw JSON or an error.
    return new Response(
      "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Codes Bizarre Run</title></head>" +
        "<body><h1>Codes Bizarre Run</h1><p>This address is the site's private event endpoint. " +
        "The pages report how the codes table is used here; there is nothing to submit by hand.</p>" +
        "<p><a href=\"/\">Back to the codes</a></p></body></html>",
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  }

  if (request.method !== "POST") {
    return new Response(
      "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>Codes Bizarre Run</title></head>" +
        "<body><h1>Method not allowed</h1><p><a href=\"/\">Back to the codes</a></p></body></html>",
      { status: 405, headers: { "Content-Type": "text/html; charset=utf-8", "X-Content-Type-Options": "nosniff" } },
    );
  }

  // The payload is accepted and discarded. No session id or attempt id is ever
  // retained in aggregate mode.
  try {
    await request.json();
  } catch {
    // A body that is not JSON is ignored, not an error: the event is optional.
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
