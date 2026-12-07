import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="404" title="This circle is still empty.">
        <p>We couldn’t find that page. Maybe it went off to meet someone.</p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 font-semibold text-ink hover:bg-cream"
        >
          Back to home
        </Link>
      </PageHero>
      <SiteFooter />
    </>
  );
}
