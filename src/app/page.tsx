import Link from "next/link";
import { AppStoreButton } from "@/components/app-store-button";
import { Avatar, PhoneMockup } from "@/components/phone-mockup";
import { Ripples } from "@/components/ripples";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const criteria = [
  "Has surfed in Bali",
  "Speaks three or more languages",
  "Has shipped an app before",
  "Plays a musical instrument",
  "Codes past midnight",
  "Has a twin",
  "Has been to Japan",
  "Owns a film camera",
  "Can cook rendang",
  "Has climbed a volcano",
  "Can solve a Rubik's cube",
  "Has a Duolingo streak",
  "Has eaten durian and liked it",
  "Prefers sunsets to sunrises",
  "Has lived in three cities",
  "Collects something unusual",
];

const steps = [
  {
    title: "Host a session",
    body: "Pick 9, 16 or 25 circles and a time limit from 15 to 60 minutes. Apple Intelligence writes “Find someone who…” prompts for your group, right on your iPhone — or write your own.",
  },
  {
    title: "Invite your group",
    body: "Share a six-letter code, a QR code or a link. People join with Sign in with Apple in a couple of taps — no forms, no passwords.",
  },
  {
    title: "Meet face to face",
    body: "Both open Meet Someone and hold your phones close. Pick the circle they fill, they confirm it on their phone, and Semeton counts the time you actually spent talking.",
  },
  {
    title: "Celebrate the recap",
    body: "A live leaderboard tracks the fastest board and who met the most people. Afterwards everyone gets a recap: who they met, the longest conversation, and where everyone’s from.",
  },
];

const features = [
  {
    title: "Real meetings only",
    body: "Nearby Interaction checks you’re standing within about two metres of each other. No ticking off names from across the room.",
    icon: (
      <>
        <circle cx="9" cy="12" r="4" />
        <circle cx="15" cy="12" r="4" />
      </>
    ),
  },
  {
    title: "Prompts made for your group",
    body: "Give a theme and on-device Apple Intelligence writes friendly, inclusive prompts — never about health, religion, politics or money.",
    icon: (
      <>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        <path d="m6 6 2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
      </>
    ),
  },
  {
    title: "Conversation starters",
    body: "Guess My Origin makes a playful, on-device guess at where a name comes from and suggests something to ask. Anyone can switch it off.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" />
      </>
    ),
  },
  {
    title: "Live leaderboard",
    body: "See who finished their board first and who met the most people. Hosts can add five minutes or end the session for everyone.",
    icon: (
      <>
        <path d="M5 20v-6M12 20V6M19 20v-9" />
      </>
    ),
  },
  {
    title: "Your Met list",
    body: "Everyone you’ve met, across every session, with how long you talked. Handy when you’re still learning names in week three.",
    icon: (
      <>
        <circle cx="9" cy="9" r="3.5" />
        <path d="M3 19c.8-3.2 3.1-5 6-5s5.2 1.8 6 5" />
        <path d="M16 6.5a3 3 0 0 1 0 5.5M18 14c1.6.6 2.6 2.4 3 5" />
      </>
    ),
  },
  {
    title: "Private by design",
    body: "No ads, no analytics, no servers of our own. Session data lives in iCloud, AI runs on device, and audio is never recorded.",
    icon: (
      <>
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      </>
    ),
  },
];

const audiences = [
  "Orientation weeks",
  "Coding bootcamps",
  "Developer academies",
  "Classrooms",
  "Team offsites",
  "Workshops & meetups",
  "New-hire onboarding",
  "Clubs & communities",
];

const faqs = [
  {
    q: "What do I need to play?",
    a: "An iPhone running iOS 26 or later, signed in to iCloud. Everyone in the session plays on their own phone. AI-written prompts need an iPhone with Apple Intelligence — on other iPhones, Semeton uses a built-in list you can edit.",
  },
  {
    q: "How does Semeton know two people really met?",
    a: "When you tap Meet Someone, your phones find each other over the local network and use Nearby Interaction to measure how close you are. The circle is only filled after the other person confirms it on their own phone.",
  },
  {
    q: "Is anything recorded?",
    a: "No audio is ever recorded. Distance measurements stay on your phone — only the length of each meeting is saved, so it can show up in your Met list and recap.",
  },
  {
    q: "Who can see my name and photo?",
    a: "Only people in the sessions you join. They see your nickname (or first name) and, if you add one, your profile photo. Your full name stays on your device.",
  },
  {
    q: "What if someone behaves badly?",
    a: "Long-press anyone on a leaderboard or in your Met list to report or block them. We review every report and remove content — and people — that break the Terms of Use.",
  },
  {
    q: "How do I delete my account?",
    a: "In the app, go to Profile → Delete Account. This permanently removes your profile, photo, the sessions you host, your boards and your Met list.",
  },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-sm font-semibold uppercase tracking-[0.16em] ${light ? "text-white/70" : "text-ink/70"}`}
    >
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="bg-semeton relative overflow-hidden">
        <SiteHeader />
        <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-4 pt-8 pb-32 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-14 lg:pb-40">
          <div>
            <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-sun" />
              An icebreaker for iPhone
            </span>
            <h1 className="mt-6 font-serif text-[3.4rem] leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[5.4rem]">
              Meet your cohort, <em className="text-sun">one circle</em> at a time.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Semeton turns the awkward first day into a game. Everyone gets a board of “Find someone
              who…” circles — and the only way to fill them is to go and talk to people.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <AppStoreButton />
              <Link
                href="#how-it-works"
                className="inline-flex h-14 items-center gap-2 rounded-2xl px-4 font-medium text-white hover:bg-white/10"
              >
                See how it works
                <span aria-hidden>→</span>
              </Link>
            </div>
            <p className="mt-6 text-sm text-white/70">No ads · No tracking · Audio never recorded</p>
          </div>

          <div className="relative mx-auto">
            <div className="animate-float">
              <PhoneMockup />
            </div>
            {/* Floating moments from a session */}
            <div className="absolute top-[46%] -left-28 hidden items-center gap-3 rounded-2xl bg-white/95 px-3.5 py-3 text-deep shadow-[0_18px_40px_-16px_rgba(15,42,35,0.5)] xl:flex">
              <Avatar name="Rina" size={34} />
              <div className="text-sm leading-tight">
                <p className="font-semibold">Rina confirmed</p>
                <p className="text-deep/60">Has surfed in Bali</p>
              </div>
            </div>
            <div className="absolute top-20 -right-32 hidden rounded-2xl bg-white/95 px-4 py-3 text-deep shadow-[0_18px_40px_-16px_rgba(15,42,35,0.5)] xl:block">
              <p className="text-xs font-medium text-deep/55">Longest conversation</p>
              <p className="mt-0.5 font-semibold">Wayan · 14 min</p>
            </div>
          </div>
        </section>
        <Ripples />
      </div>

      {/* Criteria marquee */}
      <section aria-label="Example prompts" className="overflow-hidden bg-deep py-6">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...criteria, ...criteria].map((c, i) => (
            <span
              key={i}
              aria-hidden={i >= criteria.length}
              className="whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-sm text-white/85"
            >
              <span className="font-serif italic text-sun">Find someone who</span> {c.toLowerCase()}
            </span>
          ))}
        </div>
      </section>

      <main>
        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-8 bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
            <div className="max-w-2xl">
              <Eyebrow>How it works</Eyebrow>
              <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-deep sm:text-6xl">
                From strangers to <em className="text-ink">semeton</em> in one session.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-deep/70">
                <em>Semeton</em> is Balinese for brothers and sisters — the people you belong with. It takes
                about two minutes to set up, and 15 to 60 to play.
              </p>
            </div>

            <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className="relative rounded-3xl bg-cream p-7 ring-1 ring-deep/5"
                >
                  <span className="bg-semeton flex h-11 w-11 items-center justify-center rounded-full font-serif text-2xl text-white italic">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-deep">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-deep/70">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="bg-semeton relative scroll-mt-8 overflow-hidden">
          <div className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
            <div className="max-w-2xl">
              <Eyebrow light>Features</Eyebrow>
              <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-white sm:text-6xl">
                Designed to get people <em className="text-sun">off their phones</em> — using their
                phones.
              </h2>
            </div>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article key={f.title} className="glass rounded-3xl p-7 text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-8 w-8 text-sun"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {f.icon}
                  </svg>
                  <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-white/85">{f.body}</p>
                </article>
              ))}
            </div>
          </div>
          <Ripples />
        </section>

        {/* After the session */}
        <section className="bg-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-2">
            <div>
              <Eyebrow>After the session</Eyebrow>
              <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-deep sm:text-6xl">
                Leave with names, not just a name tag.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-deep/70">
                Every player gets a recap of the people they met, how long they talked and where
                everyone’s from. Hosts see the whole room at a glance — perfect for the first day of
                a cohort, an orientation week or a team offsite.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Made for">
                {audiences.map((a) => (
                  <li
                    key={a}
                    className="rounded-full bg-cream px-4 py-2 text-sm font-medium text-ink ring-1 ring-ink/10"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Recap + leaderboard cards */}
            <div className="relative mx-auto w-full max-w-md sm:mb-32">
              <div className="bg-semeton rounded-[2rem] p-6 text-white shadow-[0_30px_60px_-30px_rgba(15,42,35,0.6)]">
                <p className="text-sm text-white/75">Cohort 2026 · Dec 7</p>
                <p className="mt-1 font-serif text-4xl italic">Suksma, Aiko.</p>
                <p className="mt-1 text-sm text-white/75">Suksma means thank you in Balinese.</p>
                <div className="mt-6 grid grid-cols-3 gap-2.5 text-center">
                  {[
                    ["16", "circles"],
                    ["11", "people met"],
                    ["2nd", "place"],
                  ].map(([value, label]) => (
                    <div key={label} className="glass rounded-2xl py-3">
                      <p className="text-2xl font-bold tabular-nums">{value}</p>
                      <p className="text-xs text-white/75">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="glass mt-3 rounded-2xl p-4">
                  <p className="text-xs font-medium text-white/75">Longest conversation</p>
                  <div className="mt-2 flex items-center gap-3">
                    <Avatar name="Wayan" size={32} />
                    <p className="font-semibold">Wayan · 14 min</p>
                  </div>
                </div>
                <div className="glass mt-3 rounded-2xl p-4">
                  <p className="text-xs font-medium text-white/75">Where the people you met are from</p>
                  <p className="mt-2 text-lg tracking-wider" aria-label="Indonesia, Japan, Korea, Germany, Brazil, Philippines">
                    🇮🇩 🇯🇵 🇰🇷 🇩🇪 🇧🇷 🇵🇭
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-36 -left-4 hidden w-60 rounded-3xl bg-white p-4 shadow-xl ring-1 ring-deep/5 sm:block lg:-left-16">
                <p className="text-xs font-semibold uppercase tracking-wider text-deep/50">Leaderboard</p>
                <ol className="mt-3 space-y-2.5 text-sm">
                  {[
                    ["Lena", "Done 18:02", true],
                    ["Aiko", "Done 21:47", false],
                    ["Tomás", "14/16", false],
                  ].map(([name, stat, lead], i) => (
                    <li key={name as string} className="flex items-center gap-2.5">
                      <span className={`w-3 font-semibold ${lead ? "text-gold" : "text-deep/40"}`}>{i + 1}</span>
                      <Avatar name={name as string} size={26} />
                      <span className="flex-1 font-medium text-deep">{name}</span>
                      <span className={`tabular-nums ${lead ? "font-semibold text-gold" : "text-deep/60"}`}>{stat}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy band */}
        <section className="bg-deep text-white">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
              <div>
                <Eyebrow light>Privacy</Eyebrow>
                <h2 className="mt-3 font-serif text-5xl leading-[1.05] sm:text-6xl">
                  No ads. No analytics. <em className="text-sun">No servers of our own.</em>
                </h2>
              </div>
              <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {[
                  ["Stored in iCloud", "Sessions sync through Apple’s CloudKit, only to people in them."],
                  ["AI stays on device", "Prompts, starters and images use Apple’s on-device models."],
                  ["Audio never recorded", "Only the length of each meeting is saved — never the distance or sound."],
                  ["Delete any time", "Profile → Delete Account removes your data for good."],
                ].map(([title, body]) => (
                  <li key={title} className="border-t border-white/15 pt-4">
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/privacy"
              className="mt-12 inline-flex items-center gap-2 font-medium text-sun hover:text-white"
            >
              Read the Privacy Policy <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-8 bg-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-3 font-serif text-5xl leading-[1.05] text-deep sm:text-6xl">
                Good questions.
              </h2>
              <p className="mt-5 text-lg text-deep/70">
                Something else?{" "}
                <Link href="/support" className="font-medium text-ink underline decoration-mint underline-offset-4">
                  Ask us
                </Link>
                .
              </p>
            </div>
            <div className="divide-y divide-deep/10 border-y border-deep/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-deep [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-ink transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-deep/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-semeton relative overflow-hidden">
          <div className="relative z-10 mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
            <h2 className="font-serif text-5xl leading-[1.05] text-white sm:text-7xl">
              Your next first day <em className="text-sun">starts here.</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
              Download Semeton, host a session, and watch the room get louder.
            </p>
            <div className="mt-9 flex justify-center">
              <AppStoreButton />
            </div>
          </div>
          <Ripples />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
