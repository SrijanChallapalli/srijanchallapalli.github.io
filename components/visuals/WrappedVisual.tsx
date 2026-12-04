/** Prompts per hour of day — an illustrative night-owl curve, not anyone's real data. */
const hours = [9, 6, 3, 1, 0, 0, 1, 2, 4, 7, 10, 12, 11, 13, 15, 14, 12, 11, 14, 18, 22, 26, 30, 21];
const peak = hours.indexOf(Math.max(...hours));
const max = hours[peak];

const stubs = [
  ["Streak", "23 days"],
  ["Typos", "412"],
  ["Please / swears", "88 / 31"],
];

/** One story slide drawn in type: segment bars, a headline stat, and the hourly histogram behind it. */
export function WrappedVisual() {
  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#2a1d4a] via-[#1b1530] to-[#120f1f] px-[7%] py-[6%] font-mono text-[#edebe6]"
      aria-hidden
    >
      <div className="absolute -right-[10%] -bottom-[30%] h-[80%] w-[60%] rounded-full bg-[var(--accent)] opacity-25 blur-[90px]" />

      {/* story segments */}
      <div className="relative flex gap-1.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/20">
            {i < 3 && <span className="block h-full w-full bg-white/90" />}
            {i === 3 && <span className="wrapped-progress block h-full bg-white/90" />}
          </span>
        ))}
      </div>

      <div className="relative mt-[6%] flex min-h-0 flex-1 gap-[7%]">
        {/* headline */}
        <div className="flex w-[38%] shrink-0 flex-col">
          <p className="text-[9px] tracking-[0.2em] text-white/55 uppercase sm:text-[11px]">Your prime time</p>
          <p className="mt-1 font-sans text-[clamp(2.25rem,7vw,4.5rem)] leading-none font-semibold tracking-tight">
            10<span className="text-[var(--accent)]">pm</span>
          </p>
          <p className="mt-2 hidden text-[11px] leading-snug text-white/60 xl:block">
            You and your agent do your best work after dark.
          </p>
          <div className="mt-auto flex flex-col gap-1.5 text-[9px] uppercase sm:gap-2 sm:text-[11px]">
            {stubs.map(([label, value], i) => (
              <div
                key={label}
                className={`justify-between gap-3 border-t border-white/10 pt-1.5 whitespace-nowrap ${i === 2 ? "hidden sm:flex" : "flex"}`}
              >
                <span className="tracking-widest text-white/45">{label}</span>
                <span className="text-white/90">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* prompts by hour */}
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-[9px] tracking-[0.2em] text-white/45 uppercase sm:text-[11px]">Prompts by hour</p>
          <div className="mt-3 flex min-h-0 flex-1 items-end gap-[2px] sm:gap-[3px]">
            {hours.map((h, i) => (
              <span
                key={i}
                className="block flex-1 rounded-t-[2px]"
                style={{
                  height: `${Math.max(3, (h / max) * 100)}%`,
                  background: i === peak ? "var(--accent)" : "rgb(255 255 255 / 0.28)",
                }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[8px] text-white/40 sm:text-[10px]">
            <span>12a</span>
            <span>6a</span>
            <span>12p</span>
            <span>6p</span>
            <span>11p</span>
          </div>
        </div>
      </div>
    </div>
  );
}
