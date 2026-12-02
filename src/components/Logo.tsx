import Image from "next/image";
import Link from "next/link";

export function Logo({
  name,
  onClick,
  light = false,
}: {
  name: string;
  onClick?: () => void;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${name} home`}
      className="flex items-center gap-2.5"
    >
      <Image
        src="/logo-mark.png"
        alt=""
        width={236}
        height={306}
        priority
        className="h-9 w-auto"
      />
      <span
        className={`font-display text-[1.45rem] font-bold tracking-tight ${light ? "text-white" : "logo-text text-ink"}`}
      >
        {name}
      </span>
    </Link>
  );
}
