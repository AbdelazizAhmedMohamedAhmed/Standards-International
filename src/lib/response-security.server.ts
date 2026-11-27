import { AsyncLocalStorage } from "node:async_hooks";
import { randomBytes } from "node:crypto";

const nonceStorage = new AsyncLocalStorage<string>();

export function withResponseNonce<T>(handleRequest: (nonce: string) => T): T {
  const nonce = randomBytes(18).toString("base64");
  return nonceStorage.run(nonce, () => handleRequest(nonce));
}

export function getResponseNonce(): string | undefined {
  return nonceStorage.getStore();
}

export function withSecurityHeaders(response: Response, nonce: string): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), geolocation=(), microphone=(), payment=(), usb=()");
  if (response.status >= 400) headers.set("X-Robots-Tag", "noindex");
  if (import.meta.env.PROD) {
    headers.set("Strict-Transport-Security", "max-age=31536000");
    if (headers.get("Content-Type")?.startsWith("text/html")) {
      headers.set(
        "Content-Security-Policy",
        [
          "default-src 'self'",
          `script-src 'self' 'nonce-${nonce}'`,
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com",
          "img-src 'self' data:",
          "object-src 'none'",
          "base-uri 'none'",
          "frame-ancestors 'none'",
          "form-action 'none'",
        ].join("; "),
      );
      headers.set("Cache-Control", "private, no-store");
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
