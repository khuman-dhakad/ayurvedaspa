import React from "react";
import { GoldHairline } from "./Ornaments";

export type SectionTone = "ivory" | "sand" | "forest";

const TONE_CLASSES: Record<SectionTone, string> = {
  ivory: "bg-ivory text-charcoal",
  sand: "bg-sand text-charcoal",
  forest: "bg-forest text-ivory",
};

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl min-w-0 px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  id,
  tone = "ivory",
  hairlineTop = false,
  className = "",
  children,
  ariaLabelledBy,
}: {
  id?: string;
  tone?: SectionTone;
  hairlineTop?: boolean;
  className?: string;
  children: React.ReactNode;
  ariaLabelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative py-14 sm:py-20 lg:py-24 ${TONE_CLASSES[tone]} ${className}`}
    >
      {hairlineTop && (
        <Container className="mb-10 sm:mb-12">
          <GoldHairline />
        </Container>
      )}
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  id?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  const alignClass = align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-2xl";
  return (
    <div className={`min-w-0 ${alignClass}`}>
      {eyebrow && (
        <p
          className={`mb-2.5 text-xs font-medium uppercase tracking-[0.2em] ${
            light ? "text-gold-light" : "text-gold-aa"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={`font-display-lg font-medium ${light ? "text-ivory" : "text-forest"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-ivory/85" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
