// Single source of truth for the canonical production domain.
// Every canonical, OG/Twitter URL, sitemap, robots and JSON-LD URL must
// derive from this — a hardcoded wrong domain here silently de-indexes
// the real site (Google follows the canonical to a domain that 404s).
export const SITE_URL = 'https://screenforge.ragzus.tech'
export const SITE_NAME = 'ScreenForge'
export const SITE_TAGLINE = 'See where your day really goes'
export const SITE_DESCRIPTION =
  'ScreenForge is a free, open-source Windows screen time tracker for Windows 10 & 11. Offline-first app-usage dashboard — no account, all data stays local. MIT licensed.'
export const SITE_OG_IMAGE = `${SITE_URL}/hero-thumbnail.png`
export const SITE_OG_IMAGE_WIDTH = 1024
export const SITE_OG_IMAGE_HEIGHT = 576

export function absoluteUrl(path = '/') {
  return new URL(path, SITE_URL).toString()
}
