"use client";

import Link from "next/link";
import { ChevronRight, Palette, Music, Tent, TentTree, ArrowLeft } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";


export default function BudayaPage() {
    const { t } = useI18n();
    return (
        <>
            <section className="bg-[#0A0A0A] pt-20 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#003087] opacity-20 transform -skew-y-12 scale-150 origin-top-left" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#64748B] mb-8">
                        <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <Link href="/programmes" className="hover:text-white transition-colors">{t.nav.programmes}</Link>
                        <ChevronRight size={12} />
                        <span className="text-white">{t.nav.culture}</span>
                    </div>
                    <Palette size={48} className="text-[#C8102E] mb-6" />
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                        {t.budayaPage.h1L1} <span className="text-[#C8102E]">{t.budayaPage.h1L2}</span> <br className="hidden md:block" />
                        {t.budayaPage.h1L3}
                    </h1>
                    <p className="text-[#94A3B8] text-base leading-relaxed max-w-2xl">
                        {t.budayaPage.desc}
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6 space-y-16">

                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <div className="aspect-[4/3] bg-[#F4F6F9] border-2 border-[#E2E8F0] flex flex-col items-center justify-center p-6 text-center">
                            <Music size={48} className="text-[#003087] mb-4 opacity-30" />
                            <span className="text-[10px] uppercase font-bold tracking-widest text-[#64748B]">
                                {t.budayaPage.list2Title}
                            </span>
                        </div>
                        <div>
                            <h3 className="font-black text-[#0A0A0A] text-3xl mb-4">{t.budayaPage.list2Title}</h3>
                            <p className="text-[#475569] text-sm leading-relaxed mb-6">
                                {t.budayaPage.list2Desc}
                            </p>
                            <ul className="space-y-2 text-sm font-semibold text-[#003087]">
                                <li className="flex gap-2 items-center"><ChevronRight size={14} className="text-[#C8102E]" /> {t.budayaPage.list3Title}</li>
                            </ul>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 items-center">
                        <div className="md:order-2 aspect-[4/3] bg-[#003087] border-2 border-[#001F5C] flex flex-col items-center justify-center p-6 text-center">
                            <Tent size={48} className="text-[#C8102E] mb-4 opacity-50" />
                            <span className="text-[10px] uppercase font-bold tracking-widest text-white/50">
                                {t.budayaPage.list1Title}
                            </span>
                        </div>
                        <div className="md:order-1">
                            <h3 className="font-black text-[#0A0A0A] text-3xl mb-4">{t.budayaPage.list1Title}</h3>
                            <p className="text-[#475569] text-sm leading-relaxed mb-6">
                                {t.budayaPage.list1Desc}
                            </p>
                            <ul className="space-y-2 text-sm font-semibold text-[#003087]">
                                <li className="flex gap-2 items-center"><ChevronRight size={14} className="text-[#C8102E]" /> {t.budayaPage.list3Title}</li>
                            </ul>
                        </div>
                    </div>

                </div>

                <div className="max-w-5xl mx-auto px-6 mt-20 text-center">
                    <Link href="/programmes" className="inline-flex items-center gap-2 text-sm font-bold text-[#0A0A0A] uppercase tracking-widest hover:text-[#C8102E] transition-colors">
                        <ArrowLeft size={16} /> {t.budayaPage.back}
                    </Link>
                </div>
            </section>
        </>
    );
}
