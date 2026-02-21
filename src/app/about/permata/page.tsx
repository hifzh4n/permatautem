"use client";

import Link from "next/link";
import { ChevronRight, Users, Heart, Target, MapPin, History } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

export default function AboutPermataPage() {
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
                <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#C8102E]/20 rotate-45 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#93C5FD] mb-6">
                        <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <span className="text-white/60">{t.nav.about}</span>
                        <ChevronRight size={12} />
                        <span className="text-white">{t.aboutPermata.breadcrumb}</span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-[#C8102E]" />
                        <span className="text-[#93C5FD] text-sm font-bold tracking-[0.2em] uppercase">
                            {t.aboutPermata.badge1}
                        </span>
                    </div>
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        {t.aboutPermata.h1L1} <br className="hidden md:block" />
                        <span className="text-[#C8102E]">{t.aboutPermata.h1L2}</span>
                    </h1>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          INTRODUCTION SECTION
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Text Content */}
                    <div>
                        <h2 className="font-black text-[#003087] text-3xl mb-6">
                            {t.aboutPermata.h2}
                        </h2>
                        <div className="space-y-5 text-[#475569] text-sm leading-relaxed">
                            <p>
                                {t.aboutPermata.p1}
                            </p>
                            <p>
                                {t.aboutPermata.p2}
                            </p>
                            <p>
                                {t.aboutPermata.p3}
                            </p>
                        </div>

                        <div className="mt-8 flex items-center gap-4">
                            <div className="w-16 h-1 bg-[#F4F6F9] relative">
                                <div className="absolute left-0 top-0 bottom-0 w-8 bg-[#C8102E]" />
                            </div>
                            <span className="text-xs font-bold text-[#003087] uppercase tracking-widest">
                                {t.aboutPermata.badge2}
                            </span>
                        </div>
                    </div>

                    {/* Right: Visual / Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#F4F6F9] border border-[#E2E8F0] p-6 group hover:border-[#003087] transition-colors">
                            <Users size={24} className="text-[#C8102E] mb-4" />
                            <h3 className="font-bold text-[#003087] text-lg mb-2">{t.aboutPermata.card1Title}</h3>
                            <p className="text-[#64748B] text-xs leading-relaxed">
                                {t.aboutPermata.card1Desc}
                            </p>
                        </div>
                        <div className="bg-[#003087] border border-[#001F5C] p-6 shadow-lg sm:translate-y-8">
                            <Heart size={24} className="text-[#C8102E] mb-4" />
                            <h3 className="font-bold text-white text-lg mb-2">{t.aboutPermata.card2Title}</h3>
                            <p className="text-[#93C5FD] text-xs leading-relaxed">
                                {t.aboutPermata.card2Desc}
                            </p>
                        </div>
                        <div className="bg-white border border-[#E2E8F0] p-6 group hover:border-[#C8102E] transition-colors">
                            <MapPin size={24} className="text-[#003087] mb-4" />
                            <h3 className="font-bold text-[#0A0A0A] text-lg mb-2">{t.aboutPermata.card3Title}</h3>
                            <p className="text-[#64748B] text-xs leading-relaxed">
                                {t.aboutPermata.card3Desc}
                            </p>
                        </div>
                        <div className="bg-[#F4F6F9] border border-[#E2E8F0] p-6 sm:translate-y-8 group hover:border-[#003087] transition-colors">
                            <Target size={24} className="text-[#C8102E] mb-4" />
                            <h3 className="font-bold text-[#003087] text-lg mb-2">{t.aboutPermata.card4Title}</h3>
                            <p className="text-[#64748B] text-xs leading-relaxed">
                                {t.aboutPermata.card4Desc}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          SEJARAH RINGKAS
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-[#F4F6F9] border-y border-[#E2E8F0]">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <History size={40} className="text-[#C8102E] mx-auto mb-6" />
                    <h2 className="font-black text-[#003087] text-3xl mb-6">
                        {t.aboutPermata.historyTitle}
                    </h2>
                    <p className="text-[#475569] text-sm leading-relaxed mb-8">
                        {t.aboutPermata.historyP1}
                    </p>
                    <p className="text-[#475569] text-sm leading-relaxed">
                        {t.aboutPermata.historyP2}
                    </p>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          OBJEKTIF UTAMA
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="font-black text-[#003087] text-3xl mb-4">
                            {t.aboutPermata.objTitle}
                        </h2>
                        <div className="h-1 w-20 bg-[#C8102E] mx-auto mb-4" />
                        <p className="text-[#64748B] text-sm">
                            {t.aboutPermata.objDesc}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="border border-[#E2E8F0] p-8 hover:shadow-lg transition-shadow">
                            <div className="font-black text-6xl text-[#E2E8F0] mb-4">01</div>
                            <h3 className="font-bold text-[#0A0A0A] text-lg mb-3">{t.aboutPermata.obj1Title}</h3>
                            <p className="text-[#64748B] text-xs leading-relaxed">
                                {t.aboutPermata.obj1Desc}
                            </p>
                        </div>
                        <div className="border border-[#E2E8F0] p-8 hover:shadow-lg transition-shadow bg-[#003087]">
                            <div className="font-black text-6xl text-white/10 mb-4">02</div>
                            <h3 className="font-bold text-white text-lg mb-3">{t.aboutPermata.obj2Title}</h3>
                            <p className="text-[#93C5FD] text-xs leading-relaxed">
                                {t.aboutPermata.obj2Desc}
                            </p>
                        </div>
                        <div className="border border-[#E2E8F0] p-8 hover:shadow-lg transition-shadow border-b-4 border-b-[#C8102E]">
                            <div className="font-black text-6xl text-[#E2E8F0] mb-4">03</div>
                            <h3 className="font-bold text-[#0A0A0A] text-lg mb-3">{t.aboutPermata.obj3Title}</h3>
                            <p className="text-[#64748B] text-xs leading-relaxed">
                                {t.aboutPermata.obj3Desc}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          CTA
      ════════════════════════════════════════════ */}
            <section className="bg-[#001F5C] border-t-4 border-[#C8102E] py-16">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="font-black text-white text-3xl mb-6">
                        {t.aboutPermata.ctaTitle}
                    </h2>
                    <p className="text-[#93C5FD] text-sm mb-8">
                        {t.aboutPermata.ctaDesc}
                    </p>
                    <Link
                        href="/about/exco"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#003087] font-bold tracking-widest uppercase hover:bg-[#F4F6F9] transition-colors text-sm"
                    >
                        {t.aboutPermata.ctaBtn} <ChevronRight size={16} />
                    </Link>
                </div>
            </section>
        </>
    );
}
