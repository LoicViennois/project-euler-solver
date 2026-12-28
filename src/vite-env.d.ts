/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/vanillajs" />

declare const __COMMIT_SHA__: string;

interface Window {
  /** Set once Vercel Analytics has skipped the page view of an auto-reload. */
  __wasAutoReload?: boolean;
}
