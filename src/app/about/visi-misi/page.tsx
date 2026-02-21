"use client";

import Link from "next/link";
import { ChevronRight, Target, Eye, Compass, Workflow, ShieldCheck, HeartPulse } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

export default function VisiMisiPage() {
    const { t } = useI18n();
    return (
        <>
            {/* ════════════════════════════════════════════
          PAGE HEADER
      ════════════════════════════════════════════ */}
            <section className="bg-[#003087] pt-20 pb-16 relative overflow-hidden">
                {/* Background Pattern */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage:
                            "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />
                {/* Abstract shape */}
                <div className="absolute -left-32 -bottom-32 w-[600px] h-[600px] bg-[#C8102E]/20 rounded-full blur-[100px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#93C5FD] mb-6">
                        <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <Link href="/about" className="hover:text-white transition-colors">{t.nav.about}</Link>
                        <ChevronRight size={12} />
                        <span className="text-white">{t.visiMisi.breadcrumb}</span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-[#C8102E]" />
                        <span className="text-[#93C5FD] text-sm font-bold tracking-[0.2em] uppercase">
                            {t.visiMisi.badge}
                        </span>
                    </div>
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        {t.visiMisi.h1}<span className="text-[#C8102E]">{t.visiMisi.h1Accent}</span>
                    </h1>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          VISION & MISSION CARDS
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-10">

                        {/* VISI CARD */}
                        <div className="bg-[#F4F6F9] border border-[#E2E8F0] p-10 md:p-14 relative group hover:border-[#003087] transition-colors">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E2E8F0] opacity-50 flex items-start justify-end -mt-4 -mr-4 pointer-events-none group-hover:bg-[#003087]/5 transition-colors">
                                <Eye size={160} className="text-white/40 -mr-10 -mt-10" />
                            </div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-[#003087] flex items-center justify-center mb-8 shadow-md">
                                    <Eye size={32} className="text-white" />
                                </div>
                                <h2 className="font-black text-[#003087] text-4xl mb-6 tracking-tight">{t.visiMisi.visiTitle}</h2>
                                <p className="text-[#0A0A0A] text-lg font-medium leading-relaxed mb-4 border-l-4 border-[#C8102E] pl-6 text-balance">
                                    {t.visiMisi.visiQuote}
                                </p>
                                <p className="text-[#475569] text-sm leading-relaxed max-w-lg mt-8">
                                    {t.visiMisi.visiDesc}
                                </p>
                            </div>
                        </div>

                        {/* MISI CARD */}
                        <div className="bg-[#003087] border border-[#001F5C] p-10 md:p-14 shadow-lg relative group">
                            <div className="absolute top-0 right-0 w-32 h-32 flex items-start justify-end -mt-4 -mr-4 pointer-events-none">
                                <Target size={160} className="text-white/5 -mr-10 -mt-10" />
                            </div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-[#C8102E] flex items-center justify-center mb-8 shadow-md">
                                    <Target size={32} className="text-white" />
                                </div>
                                <h2 className="font-black text-white text-4xl mb-6 tracking-tight">{t.visiMisi.misiTitle}</h2>
                                <ul className="space-y-6">
                                    <li className="flex gap-4 items-start">
                                        <span className="font-black text-[#C8102E] text-2xl leading-none">01</span>
                                        <p className="text-white text-base leading-relaxed">
                                            {t.visiMisi.misi1Part1}<strong className="text-[#93C5FD]">{t.visiMisi.misi1Accent}</strong>{t.visiMisi.misi1Part2}
                                        </p>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <span className="font-black text-[#C8102E] text-2xl leading-none">02</span>
                                        <p className="text-white text-base leading-relaxed">
                                            {t.visiMisi.misi2Part1}<strong className="text-[#93C5FD]">{t.visiMisi.misi2Accent}</strong>{t.visiMisi.misi2Part2}
                                        </p>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <span className="font-black text-[#C8102E] text-2xl leading-none">03</span>
                                        <p className="text-white text-base leading-relaxed">
                                            {t.visiMisi.misi3Part1}<strong className="text-[#93C5FD]">{t.visiMisi.misi3Accent}</strong>{t.visiMisi.misi3Part2}
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          CORE PRINCIPLES (TERAS)
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-[#F4F6F9] border-y border-[#E2E8F0]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="font-black text-[#003087] text-3xl uppercase tracking-wide">
                            {t.visiMisi.terasTitle1}<span className="text-[#C8102E]">{t.visiMisi.terasTitleAccent}</span>
                        </h2>
                        <div className="h-1 w-16 bg-[#C8102E] mx-auto mt-4 mb-3" />
                        <p className="text-[#64748B] text-sm max-w-xl mx-auto">
                            {t.visiMisi.terasDesc}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Teras 1 */}
                        <div className="bg-white p-8 border border-[#E2E8F0] hover:border-[#003087] transition-colors relative group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[#003087] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                            <ShieldCheck size={40} className="text-[#003087] mb-6" />
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.visiMisi.teras1Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.visiMisi.teras1Desc}
                            </p>
                        </div>

                        {/* Teras 2 */}
                        <div className="bg-white p-8 border border-[#E2E8F0] hover:border-[#C8102E] transition-colors relative group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[#C8102E] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                            <HeartPulse size={40} className="text-[#C8102E] mb-6" />
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.visiMisi.teras2Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.visiMisi.teras2Desc}
                            </p>
                        </div>

                        {/* Teras 3 */}
                        <div className="bg-white p-8 border border-[#E2E8F0] hover:border-[#003087] transition-colors relative group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-[#003087] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                            <Compass size={40} className="text-[#003087] mb-6" />
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.visiMisi.teras3Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.visiMisi.teras3Desc}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          BOTTOM CTA
      ════════════════════════════════════════════ */}
            <section className="bg-white py-16 border-t border-[#E2E8F0]">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <Workflow size={40} className="text-[#C8102E] mx-auto mb-6" />
                    <h2 className="font-black text-[#003087] text-3xl mb-4 tracking-tight">
                        {t.visiMisi.ctaTitle}
                    </h2>
                    <p className="text-[#475569] text-sm leading-relaxed mb-8 max-w-2xl mx-auto">
                        {t.visiMisi.ctaDesc}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <Link
                            href="/about/organisasi"
                            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#003087] text-white text-xs font-bold tracking-widest uppercase hover:bg-[#C8102E] transition-colors"
                        >
                            {t.visiMisi.ctaBtn} <ChevronRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
