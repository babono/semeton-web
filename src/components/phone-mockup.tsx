/** Avatar palette (background, foreground) from the app's Theme.swift. */
const palette: [string, string][] = [
  ["#F2D0C4", "#7A3E2C"],
  ["#E2DCEF", "#4C3F6E"],
  ["#F1E1C0", "#6B5122"],
  ["#D3E4EC", "#2A5266"],
  ["#D5E8DA", "#2A4C43"],
];

type Cell = { criterion: string; metName?: string };

const board: Cell[] = [
  { criterion: "Has surfed in Bali", metName: "Rina" },
  { criterion: "Speaks three languages" },
  { criterion: "Has shipped an app", metName: "Kadek" },
  { criterion: "Plays an instrument" },
  { criterion: "Codes past midnight", metName: "Tomás" },
  { criterion: "Has a twin" },
  { criterion: "Has been to Japan", metName: "Aiko" },
  { criterion: "Owns a film camera" },
  { criterion: "Can cook rendang" },
  { criterion: "Has climbed a volcano", metName: "Wayan" },
  { criterion: "Uses Vim" },
  { criterion: "Plays chess", metName: "Lena" },
  { criterion: "Has a tattoo" },
  { criterion: "Drinks tea over coffee", metName: "Joon" },
  { criterion: "Has built a game" },
  { criterion: "Rides a motorbike daily" },
];

function colorsFor(name: string) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) & 0xffff;
  return palette[hash % palette.length];
}

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const [bg, fg] = colorsFor(name);
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.4 }}
    >
      {name[0]}
    </span>
  );
}

export function PhoneMockup() {
  const filled = board.filter((c) => c.metName).length;

  return (
    <div
      role="img"
      aria-label={`The Semeton board: ${filled} of ${board.length} circles filled by people you met, with 12 minutes left.`}
      className="relative w-[300px] rounded-[3.2rem] bg-deep p-[10px] shadow-[0_40px_80px_-24px_rgba(15,42,35,0.55)] ring-1 ring-white/10 sm:w-[320px]"
    >
      <div className="bg-semeton relative overflow-hidden rounded-[2.6rem] px-4 pt-3 pb-5">
        {/* Status bar + Dynamic Island */}
        <div className="relative flex h-8 items-center justify-between px-3 text-[13px] font-semibold text-white">
          <span>9:41</span>
          <span className="absolute left-1/2 top-1 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-2.5 w-4 rounded-[3px] border border-white/90 p-[1px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-white" />
            </span>
          </span>
        </div>

        {/* Session header */}
        <div className="mt-4 px-1">
          <p className="text-[11px] font-semibold text-white/80">Cohort 2026 · Academy Bali</p>
          <div className="mt-1 flex items-end justify-between">
            <p className="text-white">
              <span className="text-[34px] font-bold leading-none tabular-nums">{filled}</span>
              <span className="text-lg font-semibold text-white/70">/{board.length}</span>
            </p>
            <span className="glass rounded-full px-3 py-1.5 text-[11px] font-semibold text-white tabular-nums">
              12:41 left
            </span>
          </div>
          <p className="mt-1 text-[11px] text-white/75">· 3rd · 7 people met</p>
        </div>

        {/* Board */}
        <div className="mt-4 grid grid-cols-4 gap-2">
          {board.map((cell, i) =>
            cell.metName ? (
              <div
                key={i}
                className="relative flex aspect-square items-center justify-center rounded-full bg-white/90 shadow-sm"
              >
                <Avatar name={cell.metName} size={40} />
                <span className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink ring-2 ring-white">
                  <svg viewBox="0 0 10 10" className="h-2 w-2" aria-hidden>
                    <path d="M2 5.2 4.2 7.3 8 3" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            ) : (
              <div
                key={i}
                className="glass flex aspect-square items-center justify-center rounded-full p-1.5 text-center text-[7.5px] font-medium leading-[1.15] text-white"
              >
                {cell.criterion}
              </div>
            ),
          )}
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-2">
          <span className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-white text-[13px] font-semibold text-ink shadow-md">
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
              <circle cx="7" cy="7" r="3" fill="currentColor" />
              <circle cx="13.5" cy="8" r="2.5" fill="currentColor" opacity=".6" />
              <path d="M1.5 16c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" fill="currentColor" />
            </svg>
            Meet Someone
          </span>
          <span className="glass flex h-11 w-11 items-center justify-center rounded-full text-white">
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
              <rect x="2" y="10" width="4" height="7" rx="1" fill="currentColor" />
              <rect x="8" y="4" width="4" height="13" rx="1" fill="currentColor" />
              <rect x="14" y="7" width="4" height="10" rx="1" fill="currentColor" />
            </svg>
          </span>
        </div>

        {/* Home indicator */}
        <div className="mx-auto mt-5 h-1 w-28 rounded-full bg-white/70" />
      </div>
    </div>
  );
}
