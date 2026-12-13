import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const UPSTREAM = process.env.QUAY_CONSOLE_SERVICE ?? "http://127.0.0.1:8787";

async function proxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await context.params;
  const dest = `${UPSTREAM}/api/${path.join("/")}${request.nextUrl.search}`;
  const headers = new Headers();
  const cookie = request.headers.get("cookie");
  if (cookie) {
    headers.set("cookie", cookie);
  }
  const origin =
    request.headers.get("origin") ?? request.nextUrl.origin;
  headers.set("origin", origin);
  headers.set("x-lab-origin", origin);
  const referer = request.headers.get("referer");
  if (referer) {
    headers.set("referer", referer);
  }
  const csrf = request.headers.get("x-csrf-token");
  if (csrf) {
    headers.set("x-csrf-token", csrf);
  }
  const contentType = request.headers.get("content-type");
  if (contentType) {
    headers.set("content-type", contentType);
  }

  const init: RequestInit = {
    method: request.method,
    headers,
    redirect: "manual",
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  const upstream = await fetch(dest, init);
  const out = new Headers();
  const pass = [
    "content-type",
    "content-disposition",
    "cache-control",
  ] as const;
  for (const name of pass) {
    const value = upstream.headers.get(name);
    if (value) {
      out.set(name, value);
    }
  }
  const setCookies =
    typeof upstream.headers.getSetCookie === "function"
      ? upstream.headers.getSetCookie()
      : [];
  for (const cookieValue of setCookies) {
    out.append("set-cookie", cookieValue);
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: out,
  });
}

export const GET = proxy;
export const POST = proxy;
export const DELETE = proxy;
