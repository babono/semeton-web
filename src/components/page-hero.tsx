import { Ripples } from "./ripples";
import { SiteHeader } from "./site-header";

/** Gradient band with the header, used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-semeton relative overflow-hidden">
      <SiteHeader />
      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14 sm:pb-28">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/75">{eyebrow}</p>
        )}
        <h1 className="mt-3 font-serif text-5xl leading-[1.05] text-white sm:text-6xl">{title}</h1>
        {children && <div className="mt-5 text-lg leading-relaxed text-white/85">{children}</div>}
      </div>
      <Ripples />
    </div>
  );
}
