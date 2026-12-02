/** Small animated, code-drawn object in the corner of a number card. Used until an image is added. */
export function StatObject({ index }: { index: number }) {
  const shapes = [
    // Three stacked discs that bob
    <span key="discs" className="absolute bottom-[8%] right-[8%] block h-[52%] w-[34%]">
      {[0, 1, 2].map((n) => (
        <span
          key={n}
          className="drift absolute left-0 h-[34%] w-full rounded-[50%] bg-gradient-to-br from-[#5fd08f] to-[#0e7a37] shadow-[0_6px_10px_-4px_rgba(6,43,28,0.5)]"
          style={{ bottom: `${n * 26}%`, "--i": n } as React.CSSProperties}
        />
      ))}
    </span>,
    // Coiled rings that sway
    <span key="rings" className="sway absolute -bottom-[14%] -right-[6%] block h-[70%] w-[48%] origin-bottom">
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className="absolute bottom-0 block rounded-t-full border-[3px] border-b-0 border-blue"
          style={{ left: `${n * 8}%`, right: `${n * 8}%`, top: `${n * 9}%` }}
        />
      ))}
    </span>,
    // Clock with a turning hand
    <span
      key="clock"
      className="absolute -bottom-[16%] -right-[6%] block aspect-square w-[44%] rounded-full bg-white shadow-[inset_0_0_0_10px_#e3d8c2,0_10px_20px_-10px_rgba(0,0,0,0.3)]"
    >
      <span className="clock-hand absolute bottom-1/2 left-[calc(50%-1.5px)] h-[30%] w-[3px] origin-bottom rounded-full bg-blue" />
      <span className="absolute bottom-1/2 left-[calc(50%-1.5px)] h-[20%] w-[3px] origin-bottom rotate-[-90deg] rounded-full bg-[#b9b9b9]" />
    </span>,
    // Rolling ball
    <span
      key="ball"
      className="spin-slow absolute -bottom-[18%] -right-[8%] block aspect-square w-[46%] overflow-hidden rounded-full bg-[radial-gradient(circle_at_32%_28%,#b9f07a_0%,#5fd04a_45%,#0e7a37_100%)] shadow-[0_10px_20px_-10px_rgba(6,43,28,0.5)]"
    >
      <span className="absolute -left-[30%] top-[18%] block h-[120%] w-[70%] rounded-full border-[3px] border-white/60" />
    </span>,
  ];
  return <span aria-hidden="true">{shapes[index % shapes.length]}</span>;
}
