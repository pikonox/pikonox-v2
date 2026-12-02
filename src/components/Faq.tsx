// `open` renders every answer expanded, so the text is immediately readable by
// visitors and by search and AI crawlers. Used on service pages.
export function Faq({
  items,
  open = false,
}: {
  items: { q: string; a: string }[];
  open?: boolean;
}) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} open={open} className="group border-b border-line">
          <summary className="flex items-center justify-between gap-6 py-5">
            <h3 className="text-xl font-semibold group-hover:text-green">{f.q}</h3>
            <span
              aria-hidden="true"
              className="faq-icon grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mist transition-transform"
            >
              <svg width="14" height="14" viewBox="0 0 14 14">
                <path
                  d="M7 1v12M1 7h12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </summary>
          <p className="max-w-[65ch] pb-6 text-slate">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
