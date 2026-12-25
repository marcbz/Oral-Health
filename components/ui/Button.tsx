import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "cta-catch bg-gradient-to-r from-[#C2412D] to-[#8E2A4A] text-white shadow-[0_10px_24px_rgba(142,42,74,0.38)] hover:from-[#D4523C] hover:to-[#A33358] hover:shadow-[0_14px_30px_rgba(142,42,74,0.48)]",
  secondary: "border border-plum/25 bg-white text-plum hover:border-plum hover:bg-petal",
  ghost: "text-plum hover:bg-petal",
  light: "bg-white text-plum shadow-soft hover:bg-petal",
};

const baseClass =
  "group inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold leading-tight transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const sizes = {
  md: "min-h-[54px] px-7 text-[17px]",
  sm: "min-h-11 px-5 text-[15px]",
};

type CommonProps = {
  variant?: Variant;
  size?: keyof typeof sizes;
  arrow?: boolean;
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
  const { variant = "primary", size = "md", arrow = false, className = "", children, ...rest } = props;
  const classes = `${baseClass} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow ? (
        <Icon name="arrow" className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
      ) : null}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchorProps } = rest;
    const external = href.startsWith("http://") || href.startsWith("https://");
    if (external) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
