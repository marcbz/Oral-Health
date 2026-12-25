"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";

const links = [
  { href: "/#signs", label: "The 7 signs" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/offer", label: "The Stage Guide" },
  { href: "/#faq", label: "Questions" },
];

type SiteHeaderProps = {
  /** Shown when the visitor can start the check from this page. */
  onStart?: () => void;
  /** Replaces the site navigation on pages with a single next step. */
  action?: { href: string; label: string };
};

export function SiteHeader({ onStart, action }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <p className="no-print bg-plum px-4 py-2 text-center text-[13px] font-medium leading-5 text-white md:text-sm">
        Free 2-minute perimenopause check<span className="hidden text-coral-soft sm:inline">. No payment, no diagnosis.</span>
      </p>
      <header className="no-print sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <Wordmark />

          {action ? (
            <Link
              href={action.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[15px] font-semibold text-plum transition hover:bg-petal"
            >
              {action.label}
            </Link>
          ) : (
            <>
              <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full px-4 py-2 text-[15px] font-medium text-ink transition hover:bg-petal hover:text-plum"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="hidden lg:block">
                {onStart ? (
                  <Button type="button" onClick={onStart} size="sm" className="cta-breathe">
                    Take the free check
                  </Button>
                ) : (
                  <Button href="/" size="sm">
                    Take the free check
                  </Button>
                )}
              </div>
              <button
                type="button"
                className="-mr-2 inline-flex h-12 w-12 items-center justify-center rounded-full text-plum hover:bg-petal lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {open && !action ? (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="fade-in absolute inset-x-0 top-full border-b border-line bg-paper shadow-card lg:hidden"
          >
            <ul className="shell divide-y divide-line py-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between font-serif text-xl text-ink"
                  >
                    {link.label}
                    <Icon name="arrow" className="h-5 w-5 text-coral" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
