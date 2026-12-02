import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-white">
      <div className="container-page py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/">
              <picture>
                <source srcSet="/assets/logo-trim.webp" type="image/webp" />
                <img
                  src="/assets/logo-trim.png"
                  alt="NeighborConnector"
                  loading="lazy"
                  decoding="async"
                  width="2838"
                  height="1688"
                  className="h-10 w-auto"
                />
              </picture>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              NeighborConnector™ is a free app by Community Care Housing, a nonprofit dedicated to affordable housing and stronger, more supportive communities.
            </p>
          </div>

          <nav aria-label="Explore Navigation">
            <h2 className="text-sm font-semibold text-ink">Explore</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Features
                </Link>
              </li>
            
              <li>
                <Link
                  href="/#faq"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Why & Guides Navigation">
            <h2 className="text-sm font-semibold text-ink">
              Discover <span className="mx-1" aria-hidden="true">&bull;</span> Build <span className="mx-1" aria-hidden="true">&bull;</span> Connect
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/how-it-works/core-features"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Discover the Possibilities
                </Link>
              </li>
              {/* <li>
                <Link
                  href="/why-it-matters"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  What, Who &amp; Why It Matters
                </Link>
              </li> */}
              <li>
                <Link
                  href="/how-it-works/circle-living"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Circle Living™
                </Link>
              </li>
                <li>
                <Link
                  href="/#how-it-works"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  How It Works
                </Link>
              </li>
              {/* <li>
                <Link
                  href="/companion-worksheet"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Companion Worksheet
                </Link>
              </li> */}
              {/* <li>
                <Link
                  href="/how-it-works/get-started"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  8-Step Roadmap
                </Link>
              </li> */}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-ink">Get in touch</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand font-medium"
                >
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <span>Contact Form &amp; Support</span>
                </Link>
              </li>
              <li>
                <a
                  href="mailto:Info@CommunityCareHousing.org"
                  className="flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  <span className="break-all">Info@CommunityCareHousing.org</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+17206932522"
                  className="flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  (720) 693-2522
                </a>
              </li>
              <li>
                <a
                  href="https://www.communitycarehousing.org"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-ink-soft transition-colors hover:text-brand"
                >
                  Community Care Housing
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-soft">
            © 2026 Community Care Housing. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href="https://www.neighborconnector.org/privacy-policy"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-ink-soft transition-colors hover:text-brand"
            >
              Privacy Policy
            </a>
            <Link
              href="/legal-disclaimer"
              className="text-xs text-ink-soft transition-colors hover:text-brand"
            >
              Legal Disclaimer
            </Link>
            <Link
              href="/child-safety-policy"
              className="text-xs text-ink-soft transition-colors hover:text-brand"
            >
              Child Safety Policy
            </Link>
            <a
              href="https://www.neighborconnector.org/terms-of-service"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-ink-soft transition-colors hover:text-brand"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
