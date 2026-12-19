'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useGithubStars, formatStars } from '@/lib/useGithubStars'

const GITHUB_REPO = 'raghav3615/screenforge'

const productLinks = [
  { label: 'Features', href: '/#features' },
  { label: 'Tour', href: '/#product' },
  { label: 'Download', href: '/#download' },
  { label: 'FAQ', href: '/faq' },
]

const developerLinks = [
  { label: 'Source', href: `https://github.com/${GITHUB_REPO}` },
  { label: 'Releases', href: `https://github.com/${GITHUB_REPO}/releases` },
  { label: 'Issues', href: `https://github.com/${GITHUB_REPO}/issues` },
]

export default function Footer() {
  const stars = useGithubStars()
  const label = formatStars(stars)
  const year = new Date().getFullYear()

  return (
    <footer id="download" className="border-t border-[var(--line)] overflow-hidden" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-[var(--panel)] px-6 py-14 sm:px-14 sm:py-20 text-center"
        >
          <div className="absolute inset-0 grid-bg opacity-70" aria-hidden="true" />
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-[280px] w-[560px] max-w-full -translate-x-1/2 rounded-full blur-[100px]" style={{ background: 'var(--glow)' }} />
          <div className="relative">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--bg-soft)]">
              <Image src="/logo.png" alt="ScreenForge" width={32} height={32} className="rounded-lg" />
            </div>
            <h2 className="display text-[34px] sm:text-[54px]">Own your attention.</h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[var(--text-2)]">
              Free. Open source. Private by architecture, not by promise.
              Takes 30 seconds to install.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="/ScreenForge-1.0.1-win-x64.exe" download className="btn-primary px-7 py-3.5 text-[15px] w-full sm:w-auto">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" /></svg>
                Download for Windows
              </a>
              <a href={`https://github.com/${GITHUB_REPO}`} target="_blank" rel="noopener noreferrer" className="btn-ghost px-7 py-3.5 text-[15px] w-full sm:w-auto" aria-label={stars !== null ? `${stars} stars on GitHub` : 'View on GitHub'}>
                GitHub{label !== null ? <span className="tabular-nums text-[var(--text-3)]"> · {label} ★</span> : null}
              </a>
            </div>
            <p className="mt-5 font-mono text-[11px] tracking-[0.1em] text-[var(--text-3)] uppercase">Requires Windows 10+ · No account · MIT licensed</p>
          </div>
        </motion.div>

        {/* xevrion.dev-style footer: quiet 13px rows — brand/copyright on top,
            inline links below, socials pushed right. No boxed columns. */}
        <div className="mt-14 flex flex-col gap-5 pb-2 text-[13px] text-[var(--text-3)]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div className="flex items-center gap-3">
              <a href="/" className="flex items-center gap-2.5 text-[var(--text-1)]" aria-label="ScreenForge home">
                <Image src="/logo.png" alt="" width={24} height={24} className="h-6 w-6 rounded-md" aria-hidden="true" />
                <span className="font-display text-[13px] font-semibold tracking-tight">ScreenForge</span>
              </a>
              <span className="text-[var(--text-3)]">© {year} ScreenForge</span>
            </div>
            <span className="hidden items-center gap-1.5 md:flex">
              Forged on Windows by{' '}
              <a href="https://ragzus.tech/" target="_blank" rel="noopener noreferrer" className="text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text-1)]">
                Raghav Dadhich
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <nav aria-label="Product" className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {productLinks.map((l) => (
                <a key={l.href} href={l.href} className="inline-flex min-h-6 items-center text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text-1)]">
                  {l.label}
                </a>
              ))}
            </nav>
            <span aria-hidden="true" className="hidden h-3 w-px bg-[var(--line-strong)] sm:block" />
            <nav aria-label="Developers" className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {developerLinks.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text-1)]">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-4 sm:ml-auto">
              <span className="hidden font-mono text-[11px] text-[var(--text-3)] lg:inline">v1.0.1 · win-x64 · MIT</span>
              <a
                href={`https://github.com/${GITHUB_REPO}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={stars !== null ? `GitHub — ${stars} stars` : 'GitHub'}
                className="inline-flex min-h-6 items-center text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text-1)]"
              >
                GitHub{label !== null ? <span className="tabular-nums text-[var(--text-3)]">&nbsp;· {label} ★</span> : null}
              </a>
              <a href="https://x.com/raghav_dadhich" target="_blank" rel="noopener noreferrer" aria-label="ScreenForge on X" className="inline-flex min-h-6 items-center text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text-1)]">
                X
              </a>
              <a href="https://ragzus.tech" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center text-[var(--text-2)] transition-colors duration-150 hover:text-[var(--text-1)]">
                Author
              </a>
            </div>
          </div>
        </div>

        {/* Giant wordmark as SVG with textLength: always exactly container
            width at every viewport — the old 19vw div overflowed/clipped. */}
        <div aria-hidden="true" className="mt-6 w-full max-w-full select-none">
          <svg viewBox="0 0 1200 150" className="block h-auto w-full" role="presentation" focusable="false" preserveAspectRatio="xMidYMid meet">
            <text
              x="600"
              y="122"
              textAnchor="middle"
              textLength="1180"
              lengthAdjust="spacingAndGlyphs"
              className="wordmark-svg-text"
            >
              SCREENFORGE
            </text>
          </svg>
        </div>
      </div>
    </footer>
  )
}
