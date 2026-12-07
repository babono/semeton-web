import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";
import { SupportForm } from "./support-form";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Semeton, report a problem or delete your account.",
  alternates: { canonical: "/support" },
};

const help = [
  {
    q: "I can’t find the person I’m meeting",
    a: "Make sure you’re both in the same session, both have Meet Someone open, and Local Network access is allowed for Semeton in Settings → Privacy & Security → Local Network. Stand close together — within about two metres.",
  },
  {
    q: "Sessions only show on my phone",
    a: "Semeton syncs sessions through iCloud. Check you’re signed in to iCloud in Settings and have an internet connection, then reopen the app.",
  },
  {
    q: "How do I join a session?",
    a: "Tap Join on the Sessions tab and type the six-letter code from your host, scan their QR code with the Camera app, or open the invite link they shared.",
  },
  {
    q: "How do I report or block someone?",
    a: "Long-press them on a leaderboard or in your Met list, or use the … button while meeting. Blocked people can’t meet you and won’t appear in your sessions.",
  },
  {
    q: "How do I delete my account?",
    a: "Open the Profile tab and tap Delete Account. Your profile, photo, the sessions you host, your boards and your Met list are deleted permanently.",
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title="How can we help?">
        <p>
          Quick answers below, or send us a message and we’ll get back to you by email.
        </p>
      </PageHero>

      <main className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.15fr]">
          <section aria-labelledby="quick-help">
            <h2 id="quick-help" className="font-serif text-4xl text-deep">
              Quick help
            </h2>
            <div className="mt-6 divide-y divide-deep/10 border-y border-deep/10">
              {help.map((h) => (
                <details key={h.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-deep [&::-webkit-details-marker]:hidden">
                    {h.q}
                    <span
                      aria-hidden
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 leading-relaxed text-deep/70">{h.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-deep/70">
              More in the <Link href="/#faq" className="font-medium text-ink underline decoration-mint underline-offset-4">FAQ</Link>,{" "}
              <Link href="/privacy" className="font-medium text-ink underline decoration-mint underline-offset-4">Privacy Policy</Link> and{" "}
              <Link href="/terms" className="font-medium text-ink underline decoration-mint underline-offset-4">Terms of Use</Link>.
            </p>
          </section>

          <section aria-labelledby="contact" className="rounded-[2rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(15,42,35,0.35)] ring-1 ring-deep/5 sm:p-9">
            <h2 id="contact" className="font-serif text-4xl text-deep">
              Contact us
            </h2>
            <p className="mt-2 mb-7 text-deep/70">
              {site.supportEmail ? (
                <>
                  Use the form, or email{" "}
                  <a href={`mailto:${site.supportEmail}`} className="font-medium text-ink underline decoration-mint underline-offset-4">
                    {site.supportEmail}
                  </a>
                  .
                </>
              ) : (
                "Tell us what’s going on and we’ll reply by email."
              )}
            </p>
            <SupportForm />
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
