import Link from "next/link";
import { JOIN_CODE_PATTERN, site } from "@/lib/site";

export function JoinCard({ code: raw }: { code: string }) {
  const code = decodeURIComponent(raw).trim().toUpperCase();

  if (!JOIN_CODE_PATTERN.test(code)) {
    return (
      <>
        <p className="font-serif text-4xl italic">Hmm, that code looks off</p>
        <p className="mt-4 text-white/85">
          Session codes are six letters and numbers. Check the link with your host, or type the
          code in the app under <strong>Sessions → Join</strong>.
        </p>
        <Link href="/" className="mt-6 inline-block font-medium text-sun underline underline-offset-4">
          What is Semeton?
        </Link>
      </>
    );
  }

  const appLink = `${site.appScheme}://join/${code}`;

  return (
    <>
      <p className="font-serif text-4xl italic">You’re invited</p>
      <p className="mt-3 text-white/85">Join this Semeton session with the code</p>
      <p
        className="mt-4 font-mono text-4xl font-bold tracking-[0.3em] tabular-nums"
        aria-label={`Code ${code.split("").join(" ")}`}
      >
        {code}
      </p>
      <a
        href={appLink}
        className="mt-7 flex h-13 w-full items-center justify-center rounded-full bg-white font-semibold text-ink shadow-md transition-colors hover:bg-cream"
      >
        Open in Semeton
      </a>
      <p className="mt-4 text-sm text-white/75">
        Nothing happened? Open Semeton, tap <strong>Join</strong> on the Sessions tab and enter the
        code above.
      </p>
    </>
  );
}
