import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';
import { absoluteUrl } from '@/lib/siteUrl';
import { GlobalFooter } from '@/components/layout/GlobalFooter';

export const metadata: Metadata = {
  title: 'Privacy Policy | TruckSizer',
  description:
    'Privacy Policy for TruckSizer covering lead data, Google AdSense advertising cookies, Google Analytics, Google Search Console telemetry, Microsoft Clarity, and user privacy rights.',
  alternates: {
    canonical: absoluteUrl('/privacy'),
  },
  openGraph: {
    title: 'Privacy Policy | TruckSizer',
    description:
      'Privacy Policy for TruckSizer covering lead data, Google AdSense advertising cookies, analytics telemetry, and user privacy rights.',
    url: absoluteUrl('/privacy'),
    type: 'website',
    siteName: 'TruckSizer',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F8F9FA] flex flex-col font-sans">
      <header className="h-14 border-b border-[#1F242F] bg-[#111318] px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-semibold text-base hover:opacity-90">
          <ArrowLeft className="w-4 h-4 text-zinc-400" />
          <span>TRUCK<span className="text-[#FF5500]">SIZER</span></span>
        </Link>
        <Link
          href="/"
          className="px-3 py-1.5 rounded-md bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold transition-colors"
        >
          Open Calculator
        </Link>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-6 sm:p-10 space-y-7 text-zinc-300 text-xs sm:text-sm leading-relaxed">
        <div className="space-y-1.5 border-b border-[#1F242F] pb-4">
          <div className="flex items-center gap-1.5 text-xs text-[#0066FF] font-semibold uppercase tracking-wider">
            <Shield className="w-4 h-4" />
            <span>Legal &amp; Privacy</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Privacy Policy</h1>
          <p className="text-xs text-zinc-400">Effective Date: December 2026</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">1. Information We Collect</h2>
          <p>
            When you use TruckSizer to calculate cargo volume, save a load plan, or request moving rate estimates, we collect the information you voluntarily submit: Origin ZIP code, Destination ZIP code, planned Move Date, Email Address, and your selected truck size and cargo inventory summary.
          </p>
          <p>
            When you browse the website, our hosting and analytics providers also automatically collect standard technical signals, including your IP address, browser type and version, operating system, device identifiers, referring URLs, and visited page URLs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">2. Google AdSense &amp; Advertising Cookies</h2>
          <p>
            TruckSizer uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website and other websites on the internet.
          </p>
          <p>
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to TruckSizer and other sites on the internet.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">3. Analytics &amp; Performance Telemetry</h2>
          <p>We use the following analytics and diagnostic tools to understand site usage, maintain search visibility, and fix usability issues:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Google Analytics:</strong> Collects aggregated page view metrics, user interactions, browser types, device identifiers, approximate location derived from IP addresses, and visited page URLs.
            </li>
            <li>
              <strong>Google Search Console Telemetry:</strong> Provides search query impressions, click performance, and indexing diagnostics for TruckSizer URLs without identifying individual visitors.
            </li>
            <li>
              <strong>Microsoft Clarity Session Analytics:</strong> Captures anonymized session interactions, scroll depth, click heatmaps, and technical signals such as IP addresses, browser types, device identifiers, and visited page URLs to diagnose layout and calculator usability issues.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">4. How We Use &amp; Share Your Data</h2>
          <p>
            Quote and load-plan details you submit are used to generate your moving cost estimate and, when you request carrier quotes, to match your route with licensed moving providers and verified broker partners. We do not sell your email address to unrelated third-party spam lists.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">5. Advertising &amp; Cookie Opt-Out Choices</h2>
          <p>You can control or opt out of personalized advertising and cookies at any time using the following methods:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Google Ads Settings:</strong> Opt out of personalized advertising from Google by visiting{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF5500] hover:underline"
              >
                adssettings.google.com
              </a>
              .
            </li>
            <li>
              <strong>Third-Party Vendor Opt-Out:</strong> Opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF5500] hover:underline"
              >
                aboutads.info/choices
              </a>
              .
            </li>
            <li>
              <strong>Browser Controls:</strong> You can block or delete cookies directly through your browser privacy settings. Disabling cookies may affect ad personalization but will not block access to the TruckSizer volume calculator.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">6. European Union &amp; United Kingdom User Consent Choices</h2>
          <p>
            If you visit TruckSizer from the European Economic Area (EEA) or the United Kingdom, you have rights under the GDPR and UK GDPR, including the right to access, correct, or delete personal data we hold about you, restrict or object to processing, and withdraw consent for non-essential advertising or analytics cookies at any time. Where required, personalized ads and non-essential cookies are only activated after you provide consent, and you may change your consent selection or use browser and opt-out controls at any time.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">7. California &amp; US State Privacy Rights (Including GPC)</h2>
          <p>
            Residents of California (under the CCPA/CPRA) and other US states with applicable privacy laws have the right to know what personal information is collected, request deletion of personal information, correct inaccurate personal information, and opt out of the sale or sharing of personal information for cross-context behavioral advertising without discrimination.
          </p>
          <p>
            TruckSizer honors browser-level <strong>Global Privacy Control (GPC)</strong> signals as a valid request to opt out of data sharing for targeted advertising where applicable. You may also exercise any state privacy right by emailing{' '}
            <a href="mailto:privacy@trucksizer.com" className="text-[#FF5500] hover:underline">
              privacy@trucksizer.com
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">8. Children&apos;s Privacy</h2>
          <p>
            TruckSizer is a general-audience moving and logistics planning utility and is not directed to children under the age of 13 (or under 16 in jurisdictions where a higher age threshold applies). We do not knowingly collect personal information from children. If you believe a child has submitted personal information through our site, contact{' '}
            <a href="mailto:privacy@trucksizer.com" className="text-[#FF5500] hover:underline">
              privacy@trucksizer.com
            </a>{' '}
            and we will delete it promptly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">9. Security, Retention &amp; Contact</h2>
          <p>
            All form submissions and API payloads are encrypted in transit using TLS. We retain lead and load-plan records only as long as needed to fulfill your request or comply with legal obligations. For privacy questions or deletion requests, email{' '}
            <a href="mailto:privacy@trucksizer.com" className="text-[#FF5500] hover:underline">
              privacy@trucksizer.com
            </a>{' '}
            or visit our{' '}
            <Link href="/contact" className="text-[#FF5500] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
