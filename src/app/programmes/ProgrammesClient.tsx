"use client";

import Link from "next/link";
import { ChevronRight, BookOpen, Heart, Palette, Users, ArrowRight, Target } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

export default function ProgrammesClient() {
    const { t } = useI18n();

    const PROGRAMMES = [
        {
            id: "akademik",
            title: t.home.progs.p1Title,
            icon: BookOpen,
            description: t.home.progs.p1Desc,
            href: "/programmes/akademik",
            color: "bg-[#003087]",
            hoverColor: "hover:border-[#003087]",
            features: ["Kelas Tambahan / Tutorial", "Klinik Resume & Temuduga", "Lawatan Industri"]
        },
        {
            id: "kebajikan",
            title: t.home.progs.p2Title,
            icon: Heart,
            description: t.home.progs.p2Desc,
            href: "/programmes/kebajikan",
            color: "bg-[#C8102E]",
            hoverColor: "hover:border-[#C8102E]",
            features: ["Skim Bantuan Kewangan", "Ziarah Kasih & Hospital", "Tabung Kilat Bencana"]
        },
        {
            id: "budaya",
            title: t.home.progs.p3Title,
            icon: Palette,
            description: t.home.progs.p3Desc,
            href: "/programmes/budaya",
            color: "bg-[#0A0A0A]",
            hoverColor: "hover:border-[#0A0A0A]",
            features: ["Malam Kebudayaan", "Pasukan Dikir Barat", "Pameran Makanan Tradisi"]
        },
        {
            id: "rangkaian",
            title: t.home.progs.p4Title,
            icon: Users,
            description: t.home.progs.p4Desc,
            href: "/programmes/rangkaian",
            color: "bg-[#64748B]",
            hoverColor: "hover:border-[#64748B]",
            features: ["Sesi Ramah Mesra (Family Day)", "Sembang Santai Alumni", "Karnival Sukan (KASUT)"]
        }
    ];

    return (
        <>
            {/* ════════════════════════════════════════════
          PAGE HEADER
      ════════════════════════════════════════════ */}
            <section className="bg-white border-b border-[#E2E8F0] pt-20 pb-16 relative overflow-hidden">
                {/* Abstract Box Patterns */}
                <div className="absolute right-0 top-0 w-1/3 h-full bg-[#F4F6F9] pointer-events-none skew-x-12 transform origin-bottom" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#64748B] mb-6">
                        <Link href="/" className="hover:text-[#003087] transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <span className="text-[#003087]">{t.nav.programmes}</span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-[#C8102E]" />
                        <span className="text-[#C8102E] text-sm font-bold tracking-[0.2em] uppercase">
                            {t.programmesPage.badge}
                        </span>
                    </div>

                    <div className="max-w-3xl">
                        <h1 className="font-black text-[#003087] text-4xl md:text-5xl tracking-tight leading-tight">
                            {t.programmesPage.h1L1}<span className="text-[#C8102E]">{t.programmesPage.h1L2}</span>
                        </h1>
                        <p className="text-[#475569] text-sm mt-4 leading-relaxed">
                            {t.programmesPage.desc}
                        </p>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          PROGRAMMES LISTING
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-[#F4F6F9]">
                <div className="max-w-7xl mx-auto px-6 space-y-12">

                    {PROGRAMMES.map((prog, index) => (
                        <div
                            key={prog.id}
                            className={`bg-white border border-[#E2E8F0] group transition-all duration-300 ${prog.hoverColor} flex flex-col md:flex-row shadow-sm hover:shadow-md relative overflow-hidden`}
                        >
                            {/* Left Accent Color Block */}
                            <div className={`w-full md:w-64 p-8 flex flex-col items-center justify-center text-center ${prog.color} text-white relative`}>
                                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                <prog.icon size={48} className="mb-4 text-white/90 relative z-10 group-hover:scale-110 transition-transform duration-500" />
                                <h2 className="font-black text-xl leading-tight relative z-10">
                                    {prog.title}
                                </h2>
                                {/* Visual Number Indicator */}
                                <div className="absolute -bottom-6 -left-2 text-6xl font-black text-white/10 select-none pointer-events-none">
                                    0{index + 1}
                                </div>
                            </div>

                            {/* Right Content Block */}
                            <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
                                <p className="text-[#475569] text-sm leading-relaxed mb-8 max-w-3xl">
                                    {prog.description}
                                </p>

                                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                                    {prog.features.map(feature => (
                                        <div key={feature} className="flex items-start gap-2 text-xs font-semibold text-[#0A0A0A] bg-[#F4F6F9] px-3 py-2 border border-[#E2E8F0]">
                                            <Target size={14} className={`flex-shrink-0 ${prog.id === "kebajikan" ? "text-[#C8102E]" : "text-[#003087]"}`} />
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <Link
                                        href={prog.href}
                                        className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#003087] text-[#003087] text-xs font-bold tracking-widest uppercase hover:bg-[#003087] hover:text-white transition-colors"
                                    >
                                        {t.programmesPage.readMore} <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* ════════════════════════════════════════════
          CTA - SUGGEST A PROGRAM
      ════════════════════════════════════════════ */}
            <section className="bg-[#003087] py-16 relative">
                {/* Subtle pattern */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: "radial-gradient(#FFFFFF 2px, transparent 2px)",
                        backgroundSize: "32px 32px"
                    }}
                />

                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="font-black text-white text-3xl mb-4 tracking-tight">
                        {t.programmesPage.ideaTitle}
                    </h2>
                    <p className="text-[#93C5FD] text-sm mb-8 leading-relaxed max-w-2xl mx-auto">
                        {t.programmesPage.ideaDesc}
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C8102E] text-white text-sm font-black tracking-widest uppercase hover:bg-[#9B0C23] transition-colors shadow-lg"
                    >
                        {t.programmesPage.ideaBtn}
                    </Link>
                </div>
            </section>

        </>
    );
}