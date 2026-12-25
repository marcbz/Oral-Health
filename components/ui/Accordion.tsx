"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export type AccordionItem = {
  title: string;
  content: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  defaultOpen?: number;
  compact?: boolean;
};

export function Accordion({ items, defaultOpen = -1, compact = false }: AccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-line">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.title} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${baseId}-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`${baseId}-panel-${index}`}
                onClick={() => setOpen(expanded ? -1 : index)}
                className={`group flex w-full items-center justify-between gap-4 text-left font-medium text-ink ${
                  compact ? "min-h-14 py-3 text-base" : "min-h-16 py-4 text-[17px] md:text-lg"
                }`}
              >
                {item.title}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                    expanded ? "rotate-45 bg-plum text-white" : "bg-petal text-plum group-hover:bg-apricot"
                  }`}
                >
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={`${baseId}-panel-${index}`}
              role="region"
              aria-labelledby={`${baseId}-button-${index}`}
              className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${
                expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="max-w-2xl pb-5 pr-10 text-base text-muted">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
