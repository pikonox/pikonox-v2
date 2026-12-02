// Shared look for the admin: one set of buttons, form controls, badges and
// panels so every screen uses the same parts.
import type { ReactNode } from "react";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/** Text boxes, date pickers and drop-downs. */
export const inputClass =
  "block w-full rounded-lg border border-[#cbd9d0] bg-white px-3 py-2 text-[0.9375rem] leading-normal text-ink " +
  "placeholder:text-[#7b869c] hover:border-[#a9bfb1] focus:border-green focus:outline-none focus:ring-3 focus:ring-green/15 " +
  "disabled:bg-[#f1f5f2] disabled:text-slate";

export const labelClass = "block text-[0.875rem] font-semibold text-ink";
export const hintClass = "mt-1 text-[0.8125rem] leading-snug text-slate";

const buttonBase =
  "inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-[0.9rem] font-semibold " +
  "transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-45";

export const button = {
  primary: `${buttonBase} bg-green text-white hover:bg-[#0a5f2a] active:bg-[#084c22]`,
  secondary: `${buttonBase} border border-[#cbd9d0] bg-white text-ink hover:border-[#93ad9d] hover:bg-[#f6f9f7] active:bg-[#edf3ef]`,
  quiet: `${buttonBase} text-slate hover:bg-[#e9f0ec] hover:text-ink active:bg-[#dfe9e3]`,
  danger: `${buttonBase} border border-[#efc8c8] bg-white text-[#a31919] hover:border-[#d99] hover:bg-[#fdf3f3] active:bg-[#fae6e6]`,
};

/** A square button holding only an icon. Always give it an aria-label. */
export const iconButton =
  "inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate transition-colors duration-150 " +
  "hover:bg-[#e9f0ec] hover:text-ink active:bg-[#dfe9e3] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent";

/** White surface with a hairline border. */
export const panel = "rounded-xl border border-[#dbe5df] bg-white";

const tones = {
  green: "bg-[#e3f4e8] text-[#0b5f2b]",
  amber: "bg-[#fdf0cf] text-[#7a4f00]",
  grey: "bg-[#eaeff0] text-[#3f4a63]",
  blue: "bg-[#e4ecff] text-[#0a3ecf]",
};

export function Badge({ tone = "grey", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return (
    <span className={cx("inline-flex h-6 items-center rounded-md px-2 text-[0.78rem] font-semibold", tones[tone])}>
      {children}
    </span>
  );
}

/** The title row at the top of every admin screen. */
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  /** Buttons shown on the right. */
  children?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="text-[1.6rem] font-bold">{title}</h1>
        {description && <p className="mt-1 max-w-[68ch] text-slate">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

/** A message for a list with nothing in it yet, saying what will appear and what to do. */
export function EmptyState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className={cx(panel, "px-6 py-12 text-center")}>
      <p className="text-[1.05rem] font-semibold">{title}</p>
      {children && <p className="mx-auto mt-1.5 max-w-[52ch] text-slate">{children}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

/** A yellow notice for something the owner should know about. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-[#ecd9a4] bg-[#fdf6e0] px-4 py-3 text-[0.9rem] text-[#5f4100]">{children}</p>
  );
}
