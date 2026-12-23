"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { CHEVRON_DOWN_PATH, LineIcon } from "@/modules/public/ui/LineIcon";

const MAIL_PATH = "M3 6h18v12H3zM3 6l9 7 9-7";

const RULES = [
  {
    title: "Approval limits",
    iconPath: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
    text: "The owner approves purchase orders, or lets a manager approve up to a set amount. The owner is always told.",
  },
  {
    title: "Automatic alerts",
    iconPath: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4",
    text: "Low stock, late deliveries, batches close to expiry, overdue shop payments and transfer differences, each one linking to the page that fixes it.",
  },
  {
    title: "Emails that matter",
    iconPath: MAIL_PATH,
    text: "Invitations, approved orders for suppliers, tracking links and delivery codes for shops, and recall emails. Every email is saved and can be resent.",
  },
];

// One item open at a time; pressing the open one closes it.
export function RulesAccordion() {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-8 flex flex-col gap-4">
      {RULES.map((rule, index) => {
        const isOpen = index === openIndex;
        const buttonId = `${id}-button-${index}`;
        const panelId = `${id}-panel-${index}`;

        return (
          <div key={rule.title} className="rounded-md border border-hairline-soft bg-canvas">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex min-h-18 w-full cursor-pointer items-center gap-3.5 rounded-md px-6 text-left text-xl font-semibold"
              >
                <LineIcon path={rule.iconPath} className="size-6" />
                {rule.title}
                <LineIcon
                  path={CHEVRON_DOWN_PATH}
                  className={cn(
                    "ml-auto transition-transform motion-reduce:transition-none",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="px-6 pb-6 leading-relaxed text-body sm:pl-15">{rule.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
