import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-coral/15 bg-panel">
      <div className="mx-auto flex max-w-sales flex-col items-center gap-2 px-4 py-5 text-center md:px-6">
        <nav aria-label="Legal" className="flex flex-wrap justify-center gap-4 text-xs">
          <Link href="/privacy" className="text-coral underline-offset-4 hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="text-coral underline-offset-4 hover:underline">
            Terms
          </Link>
          <Link href="/disclaimer" className="text-coral underline-offset-4 hover:underline">
            Medical disclaimer
          </Link>
        </nav>
      </div>
    </footer>
  );
}
