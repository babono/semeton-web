import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Wordmark } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="border-t border-deep/10 bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/app-icon.png" alt="" width={32} height={32} className="rounded-[9px]" />
            <Wordmark className="text-2xl text-deep" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-deep/65">
            An in-person icebreaker for classes, cohorts and teams. Made in Bali.
          </p>
          <p className="mt-6 font-serif text-lg italic text-ink">
            Suksma — thank you for meeting each other.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-deep/50">Product</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="text-deep/80 hover:text-ink" href="/#how-it-works">How it works</Link></li>
            <li><Link className="text-deep/80 hover:text-ink" href="/#features">Features</Link></li>
            <li><Link className="text-deep/80 hover:text-ink" href="/#faq">FAQ</Link></li>
            {site.appStoreUrl && (
              <li><a className="text-deep/80 hover:text-ink" href={site.appStoreUrl}>App Store</a></li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-deep/50">Help &amp; legal</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link className="text-deep/80 hover:text-ink" href="/support">Support</Link></li>
            <li><Link className="text-deep/80 hover:text-ink" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="text-deep/80 hover:text-ink" href="/terms">Terms of Use</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-deep/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-deep/50 sm:px-6">
          © {site.copyrightYear} Semeton. Apple, the Apple logo, iPhone and App Store are trademarks of
          Apple Inc., registered in the U.S. and other countries.
        </p>
      </div>
    </footer>
  );
}
