import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: "/support", label: "Support" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-serif italic tracking-tight ${className}`}>Semeton</span>;
}

/** Sits on top of a gradient band, so it uses white text. */
export function SiteHeader() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-white" aria-label="Semeton home">
          <Image
            src="/app-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-[10px] ring-1 ring-white/40"
            priority
          />
          <Wordmark className="text-[28px] leading-none text-white/95" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/85 transition-colors hover:bg-white/15 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Small screens: a no-JS disclosure menu. */}
        <details className="group relative md:hidden">
          <summary className="glass flex h-10 cursor-pointer list-none items-center gap-2 rounded-full px-4 text-sm font-medium text-white [&::-webkit-details-marker]:hidden">
            Menu
            <svg viewBox="0 0 12 12" className="h-3 w-3 transition-transform group-open:rotate-180" aria-hidden>
              <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </summary>
          <nav
            aria-label="Main"
            className="absolute right-0 mt-2 flex w-52 flex-col rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/5"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-deep hover:bg-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
