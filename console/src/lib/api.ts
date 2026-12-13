import type { Session } from "./types";

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    public message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

let csrfToken = "";

export function setCsrf(token: string): void {
  csrfToken = token;
}

export function getCsrf(): string {
  return csrfToken;
}

type LabFetchInit = RequestInit & { csrf?: boolean; csrfToken?: string };

export async function labFetch(
  path: string,
  init: LabFetchInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  const method = (init.method ?? "GET").toUpperCase();
  const mutating =
    init.csrf === true || (method !== "GET" && method !== "HEAD");
  const token = init.csrfToken ?? csrfToken;
  if (mutating && token) {
    headers.set("x-csrf-token", token);
  }
  if (init.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }
  return fetch(path, {
    ...init,
    headers,
    credentials: "include",
  });
}

export async function labJson<T>(
  path: string,
  init: LabFetchInit = {},
): Promise<T> {
  const response = await labFetch(path, init);
  const text = await response.text();
  let body: { code?: string; message?: string } = {};
  if (text) {
    try {
      body = JSON.parse(text) as { code?: string; message?: string };
    } catch {
      body = { message: text };
    }
  }
  if (!response.ok) {
    throw new ApiError(
      response.status,
      body.code ?? "error",
      body.message ?? response.statusText,
    );
  }
  return body as T;
}

export async function loadSession(): Promise<Session> {
  const session = await labJson<Session>("/api/session");
  setCsrf(session.csrf);
  return session;
}
