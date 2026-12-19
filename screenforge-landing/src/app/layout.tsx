import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import './globals.css'
import { Analytics } from "@vercel/analytics/next"
import {
  SITE_URL as siteUrl,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_OG_IMAGE as ogImage,
  SITE_OG_IMAGE_WIDTH as ogWidth,
  SITE_OG_IMAGE_HEIGHT as ogHeight,
  absoluteUrl,
} from '@/lib/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const display = Inter_Tight({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark light',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Brand first: a search for "screenforge" must match the title exactly.
  // Child pages use the template ("FAQ | ScreenForge") — never repeat the brand.
  title: {
    default: 'ScreenForge — Free Windows Screen Time Tracker',
    template: '%s | ScreenForge',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'screen time tracker',
    'Windows screen time',
    'Windows screen time tracker',
    'productivity app',
    'time tracking software',
    'app usage monitor',
    'digital wellbeing',
    'free screen time app',
    'open source time tracker',
    'ScreenForge',
    'Windows 11 screen time',
    'offline time tracking',
    'privacy focused tracker',
    'RescueTime alternative',
    'ManicTime alternative',
  ],
  authors: [{ name: 'Raghav Dadhich', url: 'https://ragzus.tech' }],
  creator: 'Raghav Dadhich',
  publisher: 'ScreenForge',
  applicationName: 'ScreenForge',
  category: 'Productivity',
  referrer: 'origin-when-cross-origin',
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'ScreenForge',
    title: 'ScreenForge — Free Windows Screen Time Tracker',
    description: SITE_DESCRIPTION,
    images: [{ url: ogImage, width: ogWidth, height: ogHeight, alt: 'ScreenForge — Windows screen time dashboard', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@raghav_dadhich',
    creator: '@raghav_dadhich',
    title: 'ScreenForge — Free Windows Screen Time Tracker',
    description: SITE_DESCRIPTION,
    images: [{ url: ogImage, width: ogWidth, height: ogHeight, alt: 'ScreenForge — Windows screen time dashboard' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  verification: {
    // Google Search Console: add the HTML-tag token here (or a DNS TXT record),
    // then request indexing for https://screenforge.ragzus.tech/ — this is what
    // makes the site rank #1 for a "screenforge" search; metadata alone can't.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  other: {
    'msapplication-TileColor': '#09090b',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${siteUrl}/#software`,
    name: 'ScreenForge',
    alternateName: 'ScreenForge Windows Tracker',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Windows 10, Windows 11',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    description: 'Native Windows dashboard that tracks app usage, categorizes habits, and keeps all data private and local. Offline-first, no account, MIT licensed.',
    author: { '@type': 'Person', name: 'Raghav Dadhich', url: 'https://ragzus.tech' },
    publisher: { '@type': 'Organization', name: 'ScreenForge', url: siteUrl, logo: { '@type': 'ImageObject', url: `${siteUrl}/icon.png` } },
    softwareVersion: '1.0.1',
    url: siteUrl,
    downloadUrl: absoluteUrl('/ScreenForge-1.0.1-win-x64.exe'),
    installUrl: absoluteUrl('/#download'),
    screenshot: ogImage,
    featureList: ['Screen time tracking', 'App usage breakdown', 'Notification tracking', 'Customizable themes', 'Local data storage', 'No account required'],
    license: 'https://github.com/raghav3615/screenforge/blob/main/LICENSE',
    isAccessibleForFree: true,
    codeRepository: 'https://github.com/raghav3615/screenforge',
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_NAME,
    alternateName: 'ScreenForge Windows',
    url: siteUrl,
    inLanguage: 'en',
    description: SITE_DESCRIPTION,
    publisher: { '@id': `${siteUrl}/#organization` },
    mainEntity: { '@id': `${siteUrl}/#software` },
  }

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'ScreenForge',
    alternateName: 'ScreenForge',
    url: siteUrl,
    logo: { '@type': 'ImageObject', url: `${siteUrl}/icon.png`, width: 512, height: 512 },
    sameAs: ['https://github.com/raghav3615/screenforge', 'https://x.com/raghav_dadhich'],
  }

  const webpageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${siteUrl}/#webpage`,
    url: siteUrl,
    name: 'ScreenForge — Free Windows Screen Time Tracker',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#software` },
    inLanguage: 'en',
    primaryImageOfPage: ogImage,
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageJsonLd) }} />
      </head>
      <body className={`${inter.variable} ${display.variable} ${mono.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="noise-overlay" aria-hidden="true" />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
