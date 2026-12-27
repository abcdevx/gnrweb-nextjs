import { siteConfig } from '@/config/site'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { FaDownload, FaPlay } from 'react-icons/fa'

export const metadata: Metadata = {
  title: `Book | ${siteConfig.bandName}`,
  description: `Book ${siteConfig.bandName} for your next event.`,
}

export default function BookPage() {
  const { bookingEmail, phone } = siteConfig.contact

  return (
    <>
      {/* Subhero */}
      <div className="relative border-b border-[var(--gnr-border)] h-52 sm:h-80 flex items-center justify-center overflow-hidden">
        <Image src="/photos/The Band.jpg" alt="Good n' Rowdy" fill className="object-cover" style={{ objectPosition: 'center 25%' }} priority sizes="100vw" quality={90} />
        <div className="absolute inset-0 bg-black/55" />
        <h1 className="absolute bottom-4 left-0 right-0 text-center text-4xl sm:text-6xl text-white z-10 px-4">Book The Band</h1>
      </div>

      {/* Booking content */}
      <section className="py-14 sm:py-20 px-5 sm:px-6">
        <div className="max-w-2xl mx-auto flex flex-col gap-10">

          <div className="text-center flex flex-col gap-3">
            <p className="font-[family-name:var(--gnr-font-display)] text-xs uppercase tracking-widest text-[var(--gnr-brand)]">
              Bars · Festivals · Private Events · Corporate
            </p>
            <h2 className="text-3xl sm:text-4xl">Ready to Get Rowdy?</h2>
            <p className="text-[var(--gnr-muted)] leading-relaxed">
              We play bars, festivals, weddings, private parties, and corporate events across Central Illinois and beyond. Reach out and let&apos;s make it happen.
            </p>
          </div>

          {/* Contact options */}
          <div className="flex flex-col gap-4">
            {siteConfig.social.facebook && (
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 px-5 sm:px-6 py-5 border border-[var(--gnr-brand)]/60 bg-[var(--gnr-surface)] hover:border-[var(--gnr-brand)] transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-[family-name:var(--gnr-font-display)] text-2xl text-[var(--gnr-brand)] shrink-0">f</span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-[family-name:var(--gnr-font-display)] text-xs uppercase tracking-widest text-[var(--gnr-muted)]">Message Us on Facebook</span>
                    <span className="font-[family-name:var(--gnr-font-display)] text-sm uppercase tracking-wide text-[var(--gnr-text)] group-hover:text-[var(--gnr-brand)] transition-colors truncate">Good N&apos; Rowdy Band</span>
                  </div>
                </div>
                <span className="shrink-0 font-[family-name:var(--gnr-font-display)] text-[10px] uppercase tracking-widest px-2.5 py-1 bg-[var(--gnr-brand)] text-[var(--gnr-bg)]">
                  Preferred
                </span>
              </a>
            )}
            {bookingEmail && (
              <a
                href={`mailto:${bookingEmail}`}
                className="flex items-center gap-4 px-5 sm:px-6 py-5 border border-[var(--gnr-border)] bg-[var(--gnr-surface)] hover:border-[var(--gnr-brand)] transition-colors group"
              >
                <span className="font-[family-name:var(--gnr-font-display)] text-2xl text-[var(--gnr-brand)] shrink-0">✉</span>
                <div className="flex flex-col min-w-0">
                  <span className="font-[family-name:var(--gnr-font-display)] text-xs uppercase tracking-widest text-[var(--gnr-muted)]">Email Us</span>
                  <span className="font-[family-name:var(--gnr-font-display)] text-sm tracking-wide text-[var(--gnr-text)] group-hover:text-[var(--gnr-brand)] transition-colors break-all">{bookingEmail}</span>
                </div>
              </a>
            )}
            {phone && (
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-4 px-5 sm:px-6 py-5 border border-[var(--gnr-border)] bg-[var(--gnr-surface)] hover:border-[var(--gnr-brand)] transition-colors group"
              >
                <span className="font-[family-name:var(--gnr-font-display)] text-2xl text-[var(--gnr-brand)] shrink-0">☎</span>
                <div className="flex flex-col min-w-0">
                  <span className="font-[family-name:var(--gnr-font-display)] text-xs uppercase tracking-widest text-[var(--gnr-muted)]">Call Us</span>
                  <span className="font-[family-name:var(--gnr-font-display)] text-sm uppercase tracking-wide text-[var(--gnr-text)] group-hover:text-[var(--gnr-brand)] transition-colors">{phone}</span>
                </div>
              </a>
            )}
          </div>

          {/* EPK shortcut */}
          <div className="border border-[var(--gnr-border)] bg-[var(--gnr-surface)] p-6 flex flex-col gap-4 text-center sm:text-left">
            <div className="flex flex-col gap-1">
              <p className="font-[family-name:var(--gnr-font-display)] text-xs uppercase tracking-widest text-[var(--gnr-brand)]">
                Electronic Press Kit
              </p>
              <p className="font-[family-name:var(--gnr-font-display)] text-xl uppercase tracking-wide text-[var(--gnr-text)]">
                See Us In Action Before You Book
              </p>
              <p className="text-sm text-[var(--gnr-muted)]">
                {siteConfig.epk.subheading}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/#epk-video"
                className="btn-gold inline-flex items-center justify-center gap-2 font-[family-name:var(--gnr-font-display)] uppercase tracking-widest text-xs px-6 py-3 hover:opacity-90 transition-opacity"
              >
                <FaPlay size={10} />
                Watch EPK
              </Link>
              <a
                href={siteConfig.epk.downloadPath}
                download={siteConfig.epk.downloadFilename}
                className="inline-flex items-center justify-center gap-2 font-[family-name:var(--gnr-font-display)] uppercase tracking-widest text-xs px-6 py-3 border border-[var(--gnr-brand)] text-[var(--gnr-brand)] hover:bg-[var(--gnr-brand)] hover:text-black transition-colors"
              >
                <FaDownload size={12} />
                Download EPK
              </a>
            </div>
          </div>

          {!bookingEmail && !phone && (
            <p className="text-center text-[var(--gnr-muted)]">
              Booking contact coming soon — in the meantime, reach out via Facebook or Instagram.
            </p>
          )}

        </div>
      </section>
    </>
  )
}
