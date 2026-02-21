"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Users, UserCircle2, X } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { DATA } from "@/lib/data";
import { useI18n } from "@/components/I18nProvider";

const { mt: MT } = DATA;

const EXCO = [
    { role: "Majlis Tertinggi", count: 7, label: "Teras Kepimpinan" },
    { role: "Exco Akademik & Kerjaya", count: 4, label: "Fokus Pendidikan" },
    { role: "Exco Kebajikan & Tugas-Tugas Khas", count: 4, label: "Ahli & Keselamatan" },
    { role: "Exco Multimedia & Publisiti", count: 3, label: "Media Rasmi" },
    { role: "Exco Sukan & Rekreasi", count: 3, label: "Kesihatan & Sukan" },
    { role: "Exco Kesenian & Kebudayaan", count: 3, label: "Warisan Terengganu" },
    { role: "Exco Keusahawanan", count: 3, label: "Penjanaan Dana" },
    { role: "Exco Perhubungan Luar (Alumni)", count: 2, label: "Jaringan Komuniti" },
];

export default function CartaOrganisasiPage() {
    const { t } = useI18n();
    const [selectedMember, setSelectedMember] = useState<typeof MT[0] | null>(null);

    return (
        <>
            {/* ════════════════════════════════════════════
          PAGE HEADER
      ════════════════════════════════════════════ */}
            <section className="bg-[#0A0A0A] pt-20 pb-16 relative overflow-hidden">
                {/* Background Pattern */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            "linear-gradient(45deg, #003087 25%, transparent 25%, transparent 75%, #003087 75%, #003087), linear-gradient(45deg, #003087 25%, transparent 25%, transparent 75%, #003087 75%, #003087)",
                        backgroundSize: "20px 20px",
                        backgroundPosition: "0 0, 10px 10px"
                    }}
                />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <Breadcrumbs items={[
                        { labelKey: "about", href: "/about" },
                        { labelKey: "orgChart" }
                    ]} />

                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-[#C8102E]" />
                        <span className="text-[#94A3B8] text-sm font-bold tracking-[0.2em] uppercase">
                            {t.orgChartPage.badge}
                        </span>
                    </div>
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight">
                        {t.orgChartPage.h1L1}<span className="text-[#C8102E]">{t.orgChartPage.h1L2}</span>
                    </h1>
                    <p className="text-[#94A3B8] text-sm mt-4 max-w-lg">
                        {t.orgChartPage.desc}
                    </p>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          MAJLIS TERTINGGI (Visual Hierarchy)
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-[#F4F6F9]">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="font-black text-[#003087] text-3xl uppercase tracking-wide">
                            {t.orgChartPage.mtTitle}
                        </h2>
                        <div className="h-1 w-16 bg-[#C8102E] mx-auto mt-4 mb-3" />
                        <p className="text-[#64748B] text-sm">{t.orgChartPage.mtSession}</p>
                    </div>

                    <div className="overflow-x-auto pb-4">
                        <div className="flex flex-col items-center min-w-[700px] relative mx-auto px-4">

                            {/* 1. PRESIDEN */}
                            <div
                                onClick={() => setSelectedMember(MT[0])}
                                className="bg-white border-2 border-[#003087] p-6 w-full max-w-sm text-center shadow-lg relative z-10 group hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                            >
                                <div className="w-32 h-32 mx-auto relative mb-4 flex items-end justify-center bg-transparent overflow-hidden">
                                    {MT[0].image ? (
                                        <Image src={MT[0].image} alt={MT[0].name} width={128} height={128} className="w-full h-full object-contain object-bottom drop-shadow-md group-hover:scale-110 transition-transform duration-500 will-change-transform" />
                                    ) : (
                                        <div className="w-16 h-16 bg-[#003087] flex items-center justify-center mb-4">
                                            <UserCircle2 size={32} className="text-white" />
                                        </div>
                                    )}
                                </div>
                                <div className="text-[10px] font-black tracking-widest uppercase text-[#C8102E] mb-1">
                                    {MT[0].role}
                                </div>
                                <h3 className="font-bold text-[#0A0A0A] text-lg leading-tight mb-2 group-hover:text-[#003087] transition-colors">
                                    {MT[0].name}
                                </h3>
                                <p className="text-[#64748B] text-[11px]">{MT[0].course}</p>
                            </div>

                            {/* Downward line */}
                            <div className="w-0.5 h-12 bg-[#003087]" />

                            {/* Horizontal connecting line for Timbalan */}
                            <div className="w-full max-w-[800px] border-t-2 border-[#003087] relative h-8 mx-auto">
                                <div className="absolute left-[20%] top-0 w-0.5 h-8 bg-[#003087]" />
                                <div className="absolute right-[20%] top-0 w-0.5 h-8 bg-[#003087]" />
                            </div>

                            {/* 2. TIMBALAN PRESIDEN */}
                            <div className="w-full max-w-[800px] grid grid-cols-2 gap-x-[10%] mx-auto mb-12">
                                <div onClick={() => setSelectedMember(MT[1])} className="bg-white border border-[#E2E8F0] p-6 w-full mx-auto max-w-[280px] text-center hover:border-[#003087] transition-all duration-300 group hover:-translate-y-1 hover:shadow-md cursor-pointer">
                                    <div className="w-24 h-24 mx-auto relative mb-4 flex items-end justify-center bg-transparent overflow-hidden">
                                        <Image src={MT[1].image!} alt={MT[1].name} width={96} height={96} className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_4px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="text-[10px] font-black tracking-widest uppercase text-[#003087] mb-1">
                                        {MT[1].role}
                                    </div>
                                    <h3 className="font-bold text-[#0A0A0A] text-sm mb-1 group-hover:text-[#C8102E] transition-colors">{MT[1].name}</h3>
                                    <p className="text-[#64748B] text-[10px]">{MT[1].course}</p>
                                </div>
                                <div onClick={() => setSelectedMember(MT[2])} className="bg-white border border-[#E2E8F0] p-6 w-full mx-auto max-w-[280px] text-center hover:border-[#003087] transition-all duration-300 group hover:-translate-y-1 hover:shadow-md cursor-pointer">
                                    <div className="w-24 h-24 mx-auto relative mb-4 flex items-end justify-center bg-transparent overflow-hidden">
                                        <Image src={MT[2].image!} alt={MT[2].name} width={96} height={96} className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_4px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="text-[10px] font-black tracking-widest uppercase text-[#003087] mb-1">
                                        {MT[2].role}
                                    </div>
                                    <h3 className="font-bold text-[#0A0A0A] text-sm mb-1 group-hover:text-[#C8102E] transition-colors">{MT[2].name}</h3>
                                    <p className="text-[#64748B] text-[10px]">{MT[2].course}</p>
                                </div>
                            </div>

                            {/* Secretary & Treasury Grid */}
                            <div className="w-full max-w-5xl grid grid-cols-4 gap-4">
                                {MT.slice(3).map((item) => (
                                    <div onClick={() => setSelectedMember(item)} key={item.role} className="cursor-pointer bg-white border border-[#E2E8F0] border-t-4 border-t-[#C8102E] p-5 text-center transition-all duration-300 group hover:-translate-y-1 hover:border-[#003087] hover:border-t-[#003087] hover:shadow-md">
                                        <div className="w-20 h-20 mx-auto relative mb-3 flex items-end justify-center bg-transparent overflow-hidden">
                                            <Image src={item.image!} alt={item.name} width={80} height={80} className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_4px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                        <div className="text-[9px] font-black tracking-widest uppercase text-[#64748B] mb-2 group-hover:text-[#C8102E] transition-colors">
                                            {item.role}
                                        </div>
                                        <h3 className="font-bold text-[#0A0A0A] text-sm mb-1 group-hover:text-[#003087] transition-colors">{item.name}</h3>
                                        <p className="text-[#94A3B8] text-[9px] leading-tight">{item.course}</p>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          JAWATANKUASA EXCO (Block Layout)
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#E2E8F0] pb-6">
                        <div>
                            <h2 className="font-black text-[#003087] text-3xl uppercase tracking-wide">
                                {t.orgChartPage.biroTitle}
                            </h2>
                            <p className="text-[#64748B] text-sm mt-2">
                                {t.orgChartPage.biroDesc}
                            </p>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {EXCO.map((exco, i) => (
                            <div
                                key={exco.role}
                                className={`p-6 border flex flex-col items-start group transition-colors
                  ${i === 0 ? "border-[#003087] bg-[#003087]" : "border-[#E2E8F0] hover:border-[#C8102E] bg-white"}
                `}
                            >
                                <div className={`px-2 py-1 text-[9px] font-black tracking-widest uppercase mb-4
                  ${i === 0 ? "bg-white/20 text-white" : "bg-[#F4F6F9] text-[#64748B] group-hover:bg-[#C8102E] group-hover:text-white"}
                `}>
                                    {exco.label}
                                </div>

                                <h3 className={`font-bold text-lg leading-snug mb-4 flex-1
                  ${i === 0 ? "text-white" : "text-[#0A0A0A]"}
                `}>
                                    {exco.role}
                                </h3>

                                <div className={`flex items-center gap-2 text-xs font-semibold
                  ${i === 0 ? "text-[#93C5FD]" : "text-[#003087]"}
                `}>
                                    <Users size={14} />
                                    {exco.count} {t.orgChartPage.committeeCount}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          JOIN THE TEAM CALLOUT
      ════════════════════════════════════════════ */}
            <section className="bg-[#C8102E] py-16">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="font-black text-white text-3xl mb-4 tracking-tight">
                        {t.orgChartPage.joinTitle}
                    </h2>
                    <p className="text-red-200 text-sm mb-8 leading-relaxed max-w-2xl mx-auto">
                        {t.orgChartPage.joinDesc}
                    </p>
                    <Link
                        href="/join"
                        className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#C8102E] text-sm font-black tracking-widest uppercase hover:bg-[#F4F6F9] transition-colors"
                    >
                        {t.orgChartPage.joinBtn}
                    </Link>
                </div>
            </section>

            {/* Interactive Member Modal */}
            {selectedMember && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedMember(null)}>
                    <div className="bg-white w-full max-w-md shadow-2xl overflow-hidden relative" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setSelectedMember(null)} className="absolute top-4 right-4 text-[#64748B] hover:text-[#C8102E] transition-colors z-10 bg-white/50 backdrop-blur rounded-full p-1">
                            <X size={20} />
                        </button>

                        <div className="bg-gradient-to-br from-[#003087] to-[#0A0A0A] h-32 relative flex justify-center">
                            <div className="w-32 h-32 absolute -bottom-12 flex items-end justify-center bg-transparent">
                                <Image src={selectedMember.image!} alt={selectedMember.name} width={128} height={128} className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)] scale-125" />
                            </div>
                        </div>

                        <div className="pt-16 pb-10 px-8 text-center bg-white">
                            <div className="inline-block px-3 py-1 bg-[#F4F6F9] text-[#C8102E] text-[10px] font-black tracking-widest uppercase mb-4">
                                {selectedMember.role}
                            </div>
                            <h3 className="font-black text-[#0A0A0A] text-2xl mb-2">{selectedMember.name}</h3>
                            <p className="text-[#64748B] text-sm mb-6">{selectedMember.course}</p>

                            <div className="h-1 w-12 bg-[#E2E8F0] mx-auto mb-6" />

                            <p className="text-[#475569] text-xs leading-relaxed">
                                {selectedMember.name} memikul aspirasi Majlis Tertinggi PERMATA dalam memastikan
                                kesejahteraan ahli secara keseluruhan, selari dengan objektif untuk merapatkan jaringan
                                di antara alumni dan penuntut anak Terengganu UTeM.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
