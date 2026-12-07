/**
 * Site-wide settings. Values that change per deployment come from env vars
 * so you can fill them in on Vercel without touching code.
 */
export const site = {
  name: "Semeton",
  tagline: "Meet your cohort, one circle at a time.",
  description:
    "Semeton is an in-person icebreaker for classes, cohorts and teams. Host a bingo-style session, then fill your board by actually meeting people — face to face, phones close, no small-talk scripts.",
  /** Public URL of this website, used for canonical links, OG images and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** App Store listing. Leave unset until the app is live — buttons show "Coming soon". */
  appStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL || null,
  /** Optional public support email shown on the Support page alongside the form. */
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
  /** The app's custom URL scheme, used by /join/[code]. */
  appScheme: "semeton",
  /** Last time the Privacy Policy and Terms changed. */
  legalUpdated: "December 7, 2026",
  copyrightYear: 2026,
} as const;

/** Join codes are 6 characters without ambiguous ones (0/O, 1/I/L) — same alphabet as the app. */
export const JOIN_CODE_PATTERN = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
