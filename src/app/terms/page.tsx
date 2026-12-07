import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The rules for using Semeton: be kind, no objectionable content, and how reporting works.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use">
        <p>Last updated {site.legalUpdated}</p>
      </PageHero>

      <main className="bg-paper">
        <article className="prose-semeton mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <p>
            <strong>By using Semeton you agree to these terms.</strong> They sit alongside
            Apple’s{" "}
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Licensed Application End User License Agreement
            </a>
            , which also applies to the app.
          </p>

          <h2>Be kind</h2>
          <p>Semeton is for meeting people in person. Treat everyone with respect.</p>

          <h2>No objectionable content</h2>
          <p>
            There is zero tolerance for offensive, sexual, hateful, violent or harassing names,
            photos or behavior. That includes impersonating someone else.
          </p>

          <h2>Reporting</h2>
          <p>
            Long-press anyone on a leaderboard or in your Met list, or use the … button while
            meeting, to report or block them. We review every report and remove the content, and
            the person who posted it, when it breaks these terms.
          </p>

          <h2>Your account</h2>
          <p>
            You can delete your account and the data you’ve stored at any time in{" "}
            <strong>Profile → Delete Account</strong>.
          </p>

          <h2>Hosting sessions</h2>
          <p>
            If you host a session, you’re responsible for the criteria you publish to your group.
            Keep them friendly and inclusive, and avoid anything about health, religion, politics,
            money or appearance.
          </p>

          <h2>Privacy</h2>
          <p>
            How your data is used is described in the <Link href="/privacy">Privacy Policy</Link>.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms? Get in touch through the <Link href="/support">Support page</Link>.
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
