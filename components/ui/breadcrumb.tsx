import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbLd } from "@/lib/seo/jsonld";

export type BreadcrumbItem = { label: string; href?: string };

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-stone-500">
        {items.map((item, index) => (
          <span key={item.label} className="flex items-center gap-1">
            {index > 0 && <ChevronRight size={12} className="flex-shrink-0" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-stone-800 transition">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-stone-800 font-medium">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbLd(items)} />
    </>
  );
}
