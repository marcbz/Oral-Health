import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-coral/15 bg-night/90">
      <div className="mx-auto flex max-w-sales items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="font-serif text-xl text-coral">
          Oral Health
        </Link>
        <p className="text-sm text-muted md:text-base">Free educational quiz</p>
      </div>
    </header>
  );
}
