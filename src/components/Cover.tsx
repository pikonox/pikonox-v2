// Illustrated covers for case studies. Swap for real screenshots or photos
// by replacing this component with an <Image> once project assets exist.
export function Cover({
  category,
  variant = 0,
  className = "",
}: {
  /** Category slug: "web", "design" or "digital-marketing". Anything else uses the web artwork. */
  category: string;
  variant?: number;
  className?: string;
}) {
  const flip = variant % 2 === 1;
  const kind = category === "design" || category === "digital-marketing" ? category : "web";
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-[22px] ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={`g-${kind}-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0e8a45" />
            <stop offset="1" stopColor="#0b63e0" />
          </linearGradient>
        </defs>

        {kind === "web" && (
          <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
            <rect width="400" height="300" fill={`url(#g-${kind}-${variant})`} />
            <path d="M0 300 0 210 400 150 400 300Z" fill="#0a1433" opacity=".18" />
            <rect x="56" y="48" width="288" height="210" rx="14" fill="#fff" />
            <circle cx="76" cy="66" r="4" fill="#dbe2f1" />
            <circle cx="90" cy="66" r="4" fill="#dbe2f1" />
            <circle cx="104" cy="66" r="4" fill="#dbe2f1" />
            <rect x="76" y="92" width="130" height="14" rx="7" fill="#0a1433" />
            <rect x="76" y="114" width="96" height="14" rx="7" fill="#0a1433" />
            <rect x="76" y="142" width="64" height="20" rx="10" fill="#0b4dff" />
            <rect x="228" y="88" width="96" height="78" rx="10" fill="#f2f5fc" />
            <path d="M228 150 258 122 282 142 300 128 324 150 324 156a10 10 0 0 1-10 10H238a10 10 0 0 1-10-10Z" fill="#3db54a" />
            <rect x="76" y="186" width="76" height="52" rx="8" fill="#f2f5fc" />
            <rect x="162" y="186" width="76" height="52" rx="8" fill="#f2f5fc" />
            <rect x="248" y="186" width="76" height="52" rx="8" fill="#f2f5fc" />
          </g>
        )}

        {kind === "design" && (
          <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
            <rect width="400" height="300" fill="#eaf1ff" />
            <circle cx="150" cy="140" r="92" fill={`url(#g-${kind}-${variant})`} />
            <path d="M196 232c0-70 44-128 128-150 0 86-48 150-128 150Z" fill="#3db54a" />
            <path d="M196 232c26-52 68-104 128-150" fill="none" stroke="#12873f" strokeWidth="3" />
            <rect x="44" y="232" width="34" height="34" rx="8" fill="#0a1433" />
            <rect x="86" y="232" width="34" height="34" rx="8" fill="#0b4dff" />
            <rect x="128" y="232" width="34" height="34" rx="8" fill="#0a96ff" />
            <rect x="170" y="232" width="34" height="34" rx="8" fill="#3db54a" />
            <circle cx="150" cy="140" r="34" fill="#fff" />
          </g>
        )}

        {kind === "digital-marketing" && (
          <g>
            <rect width="400" height="300" fill="#0a1433" />
            <g transform={flip ? "translate(0 14)" : undefined}>
              <rect x="56" y="196" width="40" height="56" rx="8" fill="#1b2a5c" />
              <rect x="112" y="166" width="40" height="86" rx="8" fill="#1b2a5c" />
              <rect x="168" y="142" width="40" height="110" rx="8" fill="#0b4dff" />
              <rect x="224" y="106" width="40" height="146" rx="8" fill="#0b4dff" />
              <rect x="280" y="62" width="40" height="190" rx="8" fill="#0a96ff" />
              <path
                d="M60 176 132 140 188 116 244 80 316 38"
                fill="none"
                stroke="#3db54a"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="316" cy="38" r="9" fill="#3db54a" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
