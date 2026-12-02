import Link from 'next/link';
import CtaButton from '@/components/CtaButton';
import { CONTACT_EMAIL, SITE_DOMAIN, SITE_NAME, SITE_TAGLINE } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-slate-200 bg-gradient-to-br from-white via-brand-soft to-mist pt-8 pb-2 px-4 text-ink md:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-ink">{SITE_NAME}</h2>
            <p className="mb-4 text-sm text-ink/65">{SITE_TAGLINE}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm text-violet-soft underline hover:no-underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-ink">Tools</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-ink/75 hover:text-ink hover:underline">Index Fund Calculator</Link></li>
              <li><Link href="/compound-interest-calculator" className="text-ink/75 hover:text-ink hover:underline">Compound Interest Calculator</Link></li>
              <li><Link href="/expense-ratio-calculator" className="text-ink/75 hover:text-ink hover:underline">Expense Ratio Calculator</Link></li>
              <li><Link href="/investment-growth-calculator" className="text-ink/75 hover:text-ink hover:underline">Investment Growth Calculator</Link></li>
              <li><Link href="/features" className="text-ink/75 hover:text-ink hover:underline">Features</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-ink">Guides</h2>
            <ul className="space-y-2 text-sm">
              <li><Link href="/how-it-works" className="text-ink/75 hover:text-ink hover:underline">How It Works</Link></li>
              <li><Link href="/blog/what-is-an-index-fund" className="text-ink/75 hover:text-ink hover:underline">What Is an Index Fund?</Link></li>
              <li><Link href="/blog/index-fund-vs-mutual-fund" className="text-ink/75 hover:text-ink hover:underline">Index Fund vs Mutual Fund</Link></li>
              <li><Link href="/blog/expense-ratio-explained" className="text-ink/75 hover:text-ink hover:underline">Expense Ratio Explained</Link></li>
              <li><Link href="/about-us" className="text-ink/75 hover:text-ink hover:underline">About Us</Link></li>
              <li><Link href="/contact-us" className="text-ink/75 hover:text-ink hover:underline">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-ink/75 hover:text-ink hover:underline">Privacy Policy</Link></li>
              <li><Link href="/disclaimer" className="text-ink/75 hover:text-ink hover:underline">Disclaimer</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-ink">Plan free</h2>
            <p className="mb-4 text-sm text-ink/70">
              Project contributions, compound growth, and fee drag before you invest.
            </p>
            <CtaButton
              href="/#calculator"
              size="sm"
              ariaLabel="Open the free index fund calculator"
              icon="arrow"
            >
              OPEN CALCULATOR
            </CtaButton>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-4 pb-3 text-center text-sm text-ink/60">
          <p className="mb-0">
            © 2026 {SITE_NAME}. All rights reserved. |{' '}
            <Link href="/" className="underline hover:no-underline text-ink/90">{SITE_DOMAIN}</Link>
          </p>
          <p className="mt-2 text-xs text-ink/40">
            Educational planning tool only. Not investment advice. Past returns do not guarantee future results.
          </p>
        </div>
      </div>
    </footer>
  );
}
