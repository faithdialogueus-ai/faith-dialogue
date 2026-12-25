/*
  Cloudflare Pages function: passes the scripture tools' /api calls on to the
  backend, so the browser only ever talks to this site. Only the calls the
  tools need are let through; everything else (admin pages included) is a 404.
*/
const BACKEND = "https://seekersoflight.fly.dev";

const ALLOWED = {
  GET: [
    "surahs", "languages", "verses", "similar", "wbw",
    "hadith-books", "hadith-languages", "hadith-chapters", "hadiths",
    "bible-books", "bible-translations", "bible-chapter-info", "bible-verses", "bible-similar", "bible-wbw"
  ],
  POST: ["qa", "bible-ai", "joint-qa"]
};
const MAX_BODY = 16 * 1024;

function fail(status, detail) {
  return new Response(JSON.stringify({ detail: detail }), {
    status: status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

export async function onRequest({ request, params }) {
  const name = [].concat(params.path || []).join("/");
  if (!(ALLOWED[request.method] || []).includes(name)) return fail(404, "Not found");

  const init = { method: request.method, headers: { Accept: request.headers.get("Accept") || "*/*" } };
  if (request.method === "POST") {
    // asking for JSON keeps other websites from sending questions through a visitor's browser
    if (!/^application\/json/i.test(request.headers.get("Content-Type") || "")) return fail(415, "JSON expected");
    const body = await request.text();
    if (body.length > MAX_BODY) return fail(413, "The question is too long");
    init.body = body;
    init.headers["Content-Type"] = "application/json";
  }

  let res;
  try {
    res = await fetch(BACKEND + "/api/" + name + new URL(request.url).search, init);
  } catch (e) {
    return fail(502, "The scripture service cannot be reached");
  }
  // the body is passed on as it arrives, so the AI progress messages are not held back
  return new Response(res.body, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "application/json",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
