"use client";

import Link from "next/link";
import { ChevronRight, BookOpen, GraduationCap, Briefcase, FileText, ArrowLeft } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";


export default function AkademikPage() {
    const { t } = useI18n();
    return (
        <>
            {/* ════════════════════════════════════════════
          PAGE HEADER
      ════════════════════════════════════════════ */}
            <section className="bg-[#003087] pt-20 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
                    backgroundSize: "40px 40px"
                }} />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#93C5FD] mb-8">
                        <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <Link href="/programmes" className="hover:text-white transition-colors">{t.nav.programmes}</Link>
                        <ChevronRight size={12} />
                        <span className="text-white">{t.nav.academic}</span>
                    </div>
                    <BookOpen size={48} className="text-[#C8102E] mb-6" />
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                        {t.akademikPage.h1L1} <span className="text-[#C8102E]">{t.akademikPage.h1L2}</span> <br className="hidden md:block" />
                        {t.akademikPage.h1L3}
                    </h1>
                    <p className="text-[#93C5FD] text-base leading-relaxed max-w-2xl">
                        {t.akademikPage.desc}
                    </p>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          INITIATIVES LIST
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6 space-y-12">

                    <div className="flex gap-6 items-start border-l-4 border-[#003087] pl-6">
                        <GraduationCap size={32} className="text-[#003087] flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.akademikPage.list1Title}</h3>
                            <p className="text-[#475569] text-sm leading-relaxed mb-4">
                                {t.akademikPage.list1Desc}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 items-start border-l-4 border-[#C8102E] pl-6">
                        <Briefcase size={32} className="text-[#C8102E] flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.akademikPage.list2Title}</h3>
                            <p className="text-[#475569] text-sm leading-relaxed mb-4">
                                {t.akademikPage.list2Desc}
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-6 items-start border-l-4 border-[#003087] pl-6">
                        <FileText size={32} className="text-[#003087] flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.akademikPage.list3Title}</h3>
                            <p className="text-[#475569] text-sm leading-relaxed mb-4">
                                {t.akademikPage.list3Desc}
                            </p>
                        </div>
                    </div>

                </div>

                <div className="max-w-5xl mx-auto px-6 mt-16 text-center">
                    <Link href="/programmes" className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] uppercase tracking-widest hover:text-[#C8102E] transition-colors">
                        <ArrowLeft size={16} /> {t.akademikPage.back}
                    </Link>
                </div>
            </section>
        </>
    );
}
