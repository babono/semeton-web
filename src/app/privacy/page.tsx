import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What data Semeton uses, where it is stored and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy">
        <p>Last updated {site.legalUpdated}</p>
      </PageHero>

      <main className="bg-paper">
        <article className="prose-semeton mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <p>
            Semeton is an icebreaker app for groups such as classes and cohorts. A host starts a
            session, participants join, and everyone fills a bingo-style board by meeting each other
            in person. This policy explains what data the app and this website use, and why.
          </p>

          <h2>1. Data we store</h2>
          <p>
            Semeton stores the data below in Apple’s iCloud (CloudKit) so that the people in your
            sessions can see it. We don’t run our own servers for the app.
          </p>
          <ul>
            <li>
              <strong>Sign in with Apple identifier and nickname.</strong> When you sign in, Apple
              gives the app an anonymous user identifier and, if you choose to share it, your name.
              Other participants see your nickname (or first name). Your full name stays on your
              device and is only used to guess your name’s origin.
            </li>
            <li>
              <strong>Profile photo (optional).</strong> If you add a photo, it’s uploaded so other
              participants can see it.
            </li>
            <li>
              <strong>Session data.</strong> This covers the sessions you host or join (title, circle
              criteria, timings), the circles you fill, and who you met. For each meeting the app
              stores the other person’s name and identifier, when you met, and how long you were
              together.
            </li>
            <li>
              <strong>Origin guess.</strong> If you leave “Show my origin to others” on, the guessed
              region for your name is shown next to your nickname in sessions.
            </li>
            <li>
              <strong>Reports.</strong> If you report someone, we store your identifier, theirs, the
              reason and any details you write, so we can review it.
            </li>
          </ul>
          <p>
            This data is used only to run the app’s features. It isn’t used for advertising or
            tracking, and it isn’t sold or shared with third parties.
          </p>

          <h2>2. Data that stays on your device</h2>
          <ul>
            <li>
              <strong>Proximity.</strong> Semeton uses Local Network (MultipeerConnectivity) and
              Nearby Interaction to find the person you’re meeting and measure how close you are.
              Distance measurements stay on your device. Only the resulting meeting duration is saved.
              No audio is ever recorded.
            </li>
            <li>
              <strong>On-device AI.</strong> Circle criteria, conversation starters and images are
              generated with Apple’s on-device Foundation Models and Image Playground. Prompts and
              outputs aren’t sent to us.
            </li>
            <li>
              <strong>Name-origin prediction.</strong> This runs entirely on device with a bundled
              Core ML model.
            </li>
            <li>
              <strong>Blocked people.</strong> Your block list is kept only on your device.
            </li>
          </ul>

          <h2>3. No analytics or ads</h2>
          <p>
            Semeton contains no analytics, tracking SDKs or advertising. This website doesn’t use
            cookies, analytics or trackers either.
          </p>

          <h2>4. This website and the support form</h2>
          <p>
            If you contact us through the <Link href="/support">support form</Link>, we receive the
            name, email address and message you enter, plus any optional details (such as your iOS
            version). We store this in Notion, which we use as our support inbox, and only use it
            to reply to you and fix problems. We delete support requests once they’re no longer
            needed.
          </p>

          <h2>5. Deleting your data</h2>
          <p>
            In the app, go to <strong>Profile → Delete Account</strong> to permanently delete your
            profile, photo, the sessions you host, your boards and your meeting log. People you’ve
            met keep their own record of meeting you (your nickname and the time you spent
            together). Reports you’ve filed are kept so we can act on them.
          </p>
          <p>
            To also stop using your Apple ID with Semeton, go to Settings → [your name] → Sign-In
            &amp; Security → Sign in with Apple.
          </p>

          <h2>6. Children</h2>
          <p>
            Semeton is meant for groups led by a host, such as classes and cohorts. We don’t
            knowingly collect data from children under 13. If you believe a child has used Semeton
            without permission, contact us and we’ll delete their data.
          </p>

          <h2>7. Changes</h2>
          <p>
            If we change this policy, we’ll update the date at the top of this page. Significant
            changes will also be noted in the app’s release notes.
          </p>

          <h2>8. Contact</h2>
          <p>
            If you have questions about your data, reach us through the{" "}
            <Link href="/support">Support page</Link>
            {site.supportEmail && (
              <>
                {" "}or by email at <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
              </>
            )}
            .
          </p>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
