"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

interface BreadcrumbItem {
    labelKey?: string;
    label?: string; // Fallback to raw string
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
    const { t } = useI18n();

    return (
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#64748B] mb-6">
            <Link href="/" className="hover:text-[#003087] transition-colors">
                {t.nav.home}
            </Link>

            {items.map((item, index) => {
                const isLast = index === items.length - 1;
                const localizedLabel = item.labelKey ? t.nav[item.labelKey as keyof typeof t.nav] : item.label;

                return (
                    <div key={index} className="flex items-center gap-2">
                        <ChevronRight size={12} />
                        {isLast || !item.href ? (
                            <span className="text-[#003087]">{localizedLabel}</span>
                        ) : (
                            <Link href={item.href} className="hover:text-[#003087] transition-colors">
                                {localizedLabel}
                            </Link>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
