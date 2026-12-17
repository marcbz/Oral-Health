import Link from "next/link";
import { Disclaimer } from "@/components/ui/Disclaimer";

export function SiteFooter({ showDisclaimer = true }: { showDisclaimer?: boolean }) {
  return (
    <footer className="mt-16 border-t border-coral/15 bg-panel">
      <div className="mx-auto flex max-w-sales flex-col gap-3 px-4 py-6 md:px-6">
        {showDisclaimer ? <Disclaimer /> : null}
        <nav aria-label="Legal" className="flex flex-wrap gap-4 text-sm">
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
