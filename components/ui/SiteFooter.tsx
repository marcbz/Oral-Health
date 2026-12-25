import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Medical disclaimer" },
];

function LegalLinks({ className }: { className: string }) {
  return (
    <nav aria-label="Legal" className={className}>
      {legal.map((link) => (
        <Link key={link.href} href={link.href} className="py-1 underline-offset-4 hover:underline">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteFooter({
  minimal = false,
  reserveMobileCta = false,
}: {
  minimal?: boolean;
  reserveMobileCta?: boolean;
}) {
  if (minimal) {
    return (
      <footer className="no-print border-t border-line">
        <LegalLinks className="flex flex-wrap justify-center gap-x-6 gap-y-1 px-4 py-5 text-[13px] text-muted" />
      </footer>
    );
  }

  return (
    <footer
      className={`no-print bg-plum-deep text-white ${
        reserveMobileCta ? "pb-[max(7.5rem,calc(6.75rem+env(safe-area-inset-bottom)))] md:pb-0" : ""
      }`}
    >
      <div className="shell py-12 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark light />
            <p className="mt-3 max-w-xs text-base text-white/75">
              Plain-language perimenopause education. Name what changed, then take it to your appointment.
            </p>
          </div>
          <LegalLinks className="flex flex-col gap-1 text-base text-white/90 md:items-end" />
        </div>
        <div className="mt-10 max-w-3xl space-y-2 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/70">
          <p>
            MenoWise is educational. It does not diagnose or treat any condition, and it does not replace a conversation with a clinician.
          </p>
          <p>The women pictured are fictional characters created with AI. They are not customers.</p>
        </div>
      </div>
    </footer>
  );
}
