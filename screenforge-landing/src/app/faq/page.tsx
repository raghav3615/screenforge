import type { Metadata } from 'next'
import FAQContent from './FAQContent'
import { SITE_DESCRIPTION, SITE_OG_IMAGE, SITE_OG_IMAGE_WIDTH, SITE_OG_IMAGE_HEIGHT } from '@/lib/site'

// NOTE: title here is just "FAQ" — the root layout template appends
// "| ScreenForge". Writing "FAQ — ScreenForge" here produced
// "FAQ — ScreenForge | ScreenForge" in search results.
export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'ScreenForge FAQ: installation, privacy & local storage, Windows 10/11 support, app categories, data export and troubleshooting. Free, open-source, offline-first.',
  keywords: ['ScreenForge FAQ', 'screen time tracker help', 'Windows productivity app support', 'ScreenForge help'],
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'FAQ | ScreenForge — Free Windows Screen Time Tracker',
    description: 'ScreenForge FAQ: installation, privacy & local storage, Windows support, categories and troubleshooting.',
    url: '/faq',
    siteName: 'ScreenForge',
    type: 'website',
    images: [{ url: SITE_OG_IMAGE, width: SITE_OG_IMAGE_WIDTH, height: SITE_OG_IMAGE_HEIGHT, alt: 'ScreenForge FAQ — free Windows screen time tracker' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ | ScreenForge — Free Windows Screen Time Tracker',
    description: SITE_DESCRIPTION,
    images: [{ url: SITE_OG_IMAGE, width: SITE_OG_IMAGE_WIDTH, height: SITE_OG_IMAGE_HEIGHT, alt: 'ScreenForge FAQ' }],
  },
  robots: { index: true, follow: true },
}

export default function FAQPage() {
  return <FAQContent />
}
