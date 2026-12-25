import Link from "next/link";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="MenoWise, home"
      className={`inline-flex min-h-11 items-center gap-2 font-serif text-[25px] leading-none tracking-[-0.03em] ${
        light ? "text-white" : "text-plum"
      }`}
    >
      <svg viewBox="0 0 28 28" aria-hidden="true" className="h-[26px] w-[26px]" fill="none">
        <path
          d="M23.5 8.200A11 11 0 1 0 25 14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="14" cy="14" r="4" fill={light ? "#F5B9A5" : "#E8765A"} />
      </svg>
      MenoWise
    </Link>
  );
}
