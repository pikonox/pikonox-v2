// Decorative hero illustration: a website, an app screen, a brand kit and a
// results chart, one for each thing PikoNox makes. Replace with real project
// screenshots when they exist.
export function HeroArt() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[1/0.92] w-full max-w-[620px]">
      <div className="brand-gradient slant absolute inset-x-0 bottom-0 top-[6%] overflow-hidden rounded-[40px]">
        <svg
          viewBox="0 0 24 24"
          className="absolute -right-[8%] -top-[10%] h-[70%] w-[70%] opacity-[0.13]"
        >
          <path
            fill="#fff"
            d="M12 2a10 10 0 1 0 8.7 14.9A8 8 0 1 1 14.6 2.3 10 10 0 0 0 12 2Z"
          />
          <path
            fill="#fff"
            d="m17.5 6 .9 2.1 2.3.2-1.7 1.5.5 2.2-2-1.2-2 1.2.5-2.2-1.7-1.5 2.3-.2z"
          />
        </svg>
      </div>

      {/* Website */}
      <div
        className="drift absolute left-[4%] top-0 w-[74%] rounded-[18px] bg-white p-[3.2%] shadow-[0_30px_60px_-25px_rgba(6,43,28,0.6)]"
        style={{ "--i": 0 } as React.CSSProperties}
      >
        <div className="flex items-center gap-[2%]">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-[4%] h-2.5 flex-1 rounded-full bg-mist" />
        </div>
        <div className="mt-[5%] grid grid-cols-[1.2fr_1fr] gap-[5%]">
          <div>
            <div className="h-3 w-[90%] rounded-full bg-ink sm:h-4" />
            <div className="mt-2 h-3 w-[65%] rounded-full bg-ink sm:h-4" />
            <div className="mt-3 h-1.5 w-[80%] rounded-full bg-line" />
            <div className="mt-1.5 h-1.5 w-[60%] rounded-full bg-line" />
            <div className="mt-4 h-5 w-[45%] rounded-full bg-green sm:h-6" />
          </div>
          <div className="relative overflow-hidden rounded-xl bg-ice">
            <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <circle cx="76" cy="22" r="9" fill="#0a96ff" />
              <path d="M0 80 0 58 28 34 50 52 68 40 100 62 100 80Z" fill="#3db54a" />
              <path d="M0 80 0 68 30 52 56 66 78 56 100 70 100 80Z" fill="#0e7a37" />
            </svg>
          </div>
        </div>
        <div className="mt-[5%] grid grid-cols-3 gap-[3%]">
          <div className="h-8 rounded-lg bg-mist sm:h-11" />
          <div className="h-8 rounded-lg bg-mist sm:h-11" />
          <div className="h-8 rounded-lg bg-mist sm:h-11" />
        </div>
      </div>

      {/* Brand kit */}
      <div
        className="drift absolute right-0 top-[13%] flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-[0_20px_40px_-18px_rgba(6,43,28,0.6)] sm:px-4 sm:py-3"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        <span className="font-display text-xl font-extrabold text-ink sm:text-2xl">Aa</span>
        <span className="h-5 w-5 rounded-full bg-green sm:h-6 sm:w-6" />
        <span className="h-5 w-5 rounded-full bg-leaf sm:h-6 sm:w-6" />
        <span className="h-5 w-5 rounded-full bg-blue sm:h-6 sm:w-6" />
        <span className="h-5 w-5 rounded-full bg-ink sm:h-6 sm:w-6" />
      </div>

      {/* App screen */}
      <div
        className="drift absolute bottom-[4%] right-[5%] w-[31%] rounded-[26px] bg-ink p-[1.6%] shadow-[0_30px_50px_-20px_rgba(6,43,28,0.7)]"
        style={{ "--i": 2 } as React.CSSProperties}
      >
        <div className="rounded-[20px] bg-white p-[9%]">
          <div className="mx-auto h-1.5 w-[34%] rounded-full bg-line" />
          <div className="mt-[12%] h-2.5 w-[70%] rounded-full bg-ink" />
          <div className="mt-[10%] aspect-[4/3] rounded-xl bg-gradient-to-br from-leaf to-sky" />
          {[0, 1, 2].map((r) => (
            <div key={r} className="mt-[9%] flex items-center gap-[8%]">
              <span className="h-5 w-5 shrink-0 rounded-full bg-mist" />
              <span className="h-1.5 flex-1 rounded-full bg-line" />
            </div>
          ))}
          <div className="mt-[12%] h-6 rounded-full bg-green" />
        </div>
      </div>

      {/* Results chart */}
      <div
        className="drift absolute bottom-[9%] left-0 w-[44%] rounded-[18px] bg-white p-[3%] shadow-[0_30px_50px_-22px_rgba(6,43,28,0.6)]"
        style={{ "--i": 3 } as React.CSSProperties}
      >
        <div className="flex items-center justify-between">
          <div className="h-2 w-[40%] rounded-full bg-ink" />
          <span className="grid h-6 w-6 place-items-center rounded-full bg-mist">
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path
                d="M2 9 6 3l4 6"
                fill="none"
                stroke="#0e7a37"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <svg viewBox="0 0 200 90" className="mt-[6%] w-full">
          <rect x="6" y="58" width="24" height="30" rx="5" fill="#d3e4d9" />
          <rect x="40" y="46" width="24" height="42" rx="5" fill="#d3e4d9" />
          <rect x="74" y="36" width="24" height="52" rx="5" fill="#3db54a" />
          <rect x="108" y="24" width="24" height="64" rx="5" fill="#3db54a" />
          <rect x="142" y="12" width="24" height="76" rx="5" fill="#0e7a37" />
          <path
            d="M18 48 52 36 86 26 120 14 172 4"
            fill="none"
            stroke="#0b4dff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="172" cy="4" r="6" fill="#0b4dff" />
        </svg>
      </div>
    </div>
  );
}
