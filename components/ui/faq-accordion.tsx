import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { faqLd } from "@/lib/seo/jsonld";

type FAQItem = { question: string; answer: string };

/**
 * Server-rendered FAQ built on <details>: every answer is present in the initial HTML
 * (crawlers and AI engines can read it) and the FAQPage JSON-LD is generated from the
 * same items, so visible content and markup always match.
 */
export function FAQAccordion({ items, schema = true }: { items: FAQItem[]; schema?: boolean }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <details
          key={item.question}
          open={index === 0}
          className="group overflow-hidden rounded-2xl border border-stone-200 bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-medium text-stone-900">{item.question}</h3>
            <ChevronDown className="h-4 w-4 flex-shrink-0 text-stone-500 transition group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-stone-600">{item.answer}</p>
        </details>
      ))}
      {schema ? <JsonLd data={faqLd(items)} /> : null}
    </div>
  );
}
