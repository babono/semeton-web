import type { Metadata } from "next";
import { Suspense } from "react";
import { AppStoreButton } from "@/components/app-store-button";
import { Ripples } from "@/components/ripples";
import { SiteHeader } from "@/components/site-header";
import { JoinCard } from "./join-card";

export const metadata: Metadata = {
  title: "You’re invited",
  description: "You’ve been invited to a Semeton session. Open the app to join.",
  robots: { index: false },
};

/**
 * Web fallback for invite links: https://<site>/join/K7Q2MP opens
 * semeton://join/K7Q2MP when the app is installed, or points to the App Store.
 */
export default function JoinPage({ params }: PageProps<"/join/[code]">) {
  return (
    <div className="bg-semeton relative flex min-h-dvh flex-col overflow-hidden">
      <SiteHeader />
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 pt-6 pb-40 sm:px-6">
        <div className="glass w-full max-w-md rounded-[2rem] p-7 text-center text-white sm:p-9">
          <Suspense fallback={<JoinCardSkeleton />}>
            {params.then(({ code }) => (
              <JoinCard code={code} />
            ))}
          </Suspense>
          <div className="mt-8 border-t border-white/20 pt-7">
            <p className="text-sm text-white/80">Don’t have Semeton yet?</p>
            <AppStoreButton className="mt-3" />
          </div>
        </div>
      </main>
      <Ripples />
    </div>
  );
}

function JoinCardSkeleton() {
  return (
    <div aria-hidden>
      <p className="font-serif text-4xl italic">You’re invited</p>
      <div className="mx-auto mt-6 h-14 w-56 animate-pulse rounded-2xl bg-white/20" />
      <div className="mx-auto mt-6 h-13 w-full animate-pulse rounded-full bg-white/30" />
    </div>
  );
}
