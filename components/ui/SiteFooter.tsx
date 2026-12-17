import Link from "next/link";
import { Disclaimer } from "@/components/ui/Disclaimer";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-coral/10 bg-white">
      <div className="mx-auto flex max-w-sales flex-col gap-4 px-4 py-8 md:px-6">
        <Disclaimer />
        <nav aria-label="Legal" className="flex flex-wrap gap-4 text-base">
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
