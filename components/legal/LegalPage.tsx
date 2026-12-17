import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";

export function LegalPage({
  title,
  children,
  showFooterDisclaimer = true,
}: {
  title: string;
  children: React.ReactNode;
  showFooterDisclaimer?: boolean;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteHeader />
      <main className="mx-auto w-full max-w-quiz px-4 py-10 md:px-6">
        <article className="rounded-card bg-panel p-5 shadow-card md:p-8">
          <h1 className="font-serif text-[32px] text-ink md:text-[40px]">{title}</h1>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink md:text-lg">{children}</div>
          <p className="mt-6 text-base text-muted">
            This page is a placeholder policy for launch. Replace it with counsel-reviewed text before public marketing.
          </p>
        </article>
      </main>
      <SiteFooter showDisclaimer={showFooterDisclaimer} />
    </div>
  );
}
