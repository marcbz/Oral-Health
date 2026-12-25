import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <SiteHeader />
      <main className="mx-auto w-full max-w-quiz flex-1 px-5 pb-20 pt-10 md:px-6 md:pt-16">
        <article>
          <h1 className="h-section">{title}</h1>
          <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink md:text-lg">{children}</div>
          <p className="mt-10 border-t border-line pt-5 text-sm text-muted">
            This page is a placeholder policy for launch. Replace it with counsel-reviewed text before public marketing.
          </p>
        </article>
      </main>
      <div className="mt-auto">
        <SiteFooter />
      </div>
    </div>
  );
}
