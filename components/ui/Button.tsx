import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-[#F0C27A] to-[#E0A45A] text-[#2A160C] hover:from-[#F6D094] hover:to-[#E8B56A] active:from-[#E0A45A] active:to-[#C98B3E] shadow-soft",
  secondary:
    "bg-panel text-ink border border-coral/30 hover:bg-blush active:bg-mint",
  ghost: "bg-transparent text-coral hover:bg-blush active:bg-mint",
};

const baseClass =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-center text-base font-semibold transition duration-150 disabled:cursor-not-allowed disabled:opacity-60";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${baseClass} ${variants[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    const { href, ...anchorProps } = rest;
    const external = href.startsWith("http://") || href.startsWith("https://");
    if (external) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
