
// Public (browser-visible) configuration. Never put secrets in NEXT_PUBLIC_* variables.
// Next.js inlines process.env.NEXT_PUBLIC_* at build time, so each must be read literally.

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    'NEXT_PUBLIC_API_URL is not set. Copy .env.example to .env and fill it in.',
  );
}

/** Backend base URL including the version prefix, without a trailing slash. */
const fallbackApiUrl = apiUrl.replace(/\/+$/, '');

/**
 * In the browser, use the hostname that served the frontend.
 * This supports both localhost and access from another device on the LAN.
 * During server-side rendering, use the configured fallback URL.
 */
export const API_URL =
  typeof window === 'undefined'
    ? fallbackApiUrl
    : `${window.location.protocol}//${window.location.hostname}:3001/api/v1`;
