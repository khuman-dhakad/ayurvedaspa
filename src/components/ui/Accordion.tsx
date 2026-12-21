import React from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({
  items,
  className = "",
}: {
  items: AccordionItemData[];
  className?: string;
}) {
  return (
    <div className={`divide-y divide-gold/30 border-y border-gold/30 ${className}`}>
      {items.map((item, idx) => (
        <details key={item.id} open={idx === 0} className="ayur-accordion group py-1">
          <summary className="ayur-summary flex min-h-[52px] cursor-pointer items-center justify-between gap-4 py-3.5 text-left font-medium text-forest transition-colors hover:text-terracotta-aa focus-visible:outline-2 focus-visible:outline-gold">
            <span className="min-w-0 text-base sm:text-lg leading-snug">{item.question}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-gold-aa transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 pr-6 text-sm sm:text-base leading-relaxed text-muted">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
