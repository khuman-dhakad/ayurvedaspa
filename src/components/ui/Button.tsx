import React from "react";
import Link from "next/link";

export type ButtonVariant =
  "forest" | "terracotta" | "outline" | "outlineLight" | "ghost" | "whatsapp";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
};

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
    external?: never;
  };

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  forest: "bg-forest text-ivory hover:bg-forest-soft border border-forest shadow-sm",
  terracotta:
    "bg-terracotta-aa text-ivory hover:bg-terracotta border border-terracotta-aa shadow-sm",
  outline:
    "bg-transparent text-forest border border-forest/40 hover:border-forest hover:bg-forest/5",
  outlineLight:
    "bg-transparent text-ivory border border-ivory/50 hover:border-ivory hover:bg-ivory/10",
  ghost: "bg-transparent text-forest hover:bg-forest/5 border border-transparent",
  whatsapp: "bg-forest text-ivory hover:bg-forest-soft border border-gold/60 shadow-sm",
};

const BASE_CLASSES =
  "inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-55";

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const variant = props.variant ?? "forest";
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${props.className ?? ""}`;

  if (typeof props.href === "string") {
    const { href, external, children } = props;
    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      const isHttp = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children, type = "button", ...rest } = props;
  void _v;
  void _c;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
