import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Placeholder } from "./Placeholder";

export type FaqItem = { q: string; a: string[]; placeholder?: string };

export function Faq({ items, idPrefix = "faq" }: { items: FaqItem[]; idPrefix?: string }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {items.map((item, index) => (
        <AccordionItem key={item.q} value={`${idPrefix}-${index}`} className="border-b border-border">
          <AccordionTrigger className="gap-6 py-6 text-left font-serif text-[1.4rem] leading-snug font-medium hover:no-underline sm:text-2xl">
            {item.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-7 text-base leading-relaxed text-muted-foreground">
            <div className="space-y-4">
              {item.a.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {item.placeholder ? (
                <p className="text-foreground">
                  <Placeholder>{item.placeholder}</Placeholder>
                </p>
              ) : null}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
