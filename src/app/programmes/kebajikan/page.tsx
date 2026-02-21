"use client";

import Link from "next/link";
import { ChevronRight, Heart, HandHeart, ShieldPlus, ArrowLeft, Hospital } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";


export default function KebajikanPage() {
    const { t } = useI18n();
    return (
        <>
            <section className="bg-[#C8102E] pt-20 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: "linear-gradient(45deg, #FFFFFF 25%, transparent 25%, transparent 75%, #FFFFFF 75%, #FFFFFF)",
                    backgroundSize: "20px 20px"
                }} />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-white/70 mb-8">
                        <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <Link href="/programmes" className="hover:text-white transition-colors">{t.nav.programmes}</Link>
                        <ChevronRight size={12} />
                        <span className="text-white">{t.nav.welfare}</span>
                    </div>
                    <Heart size={48} className="text-white mb-6" />
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                        {t.kebajikanPage.h1L1} <span className="text-[#003087]">{t.kebajikanPage.h1L2}</span> <br className="hidden md:block" />
                        {t.kebajikanPage.h1L3}
                    </h1>
                    <p className="text-red-100 text-base leading-relaxed max-w-2xl">
                        {t.kebajikanPage.desc}
                    </p>
                </div>
            </section>

            <section className="py-20 bg-[#F4F6F9]">
                <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8">

                    {/* Card 1 */}
                    <div className="bg-white border text-center p-8 border-[#E2E8F0] hover:border-[#C8102E] transition-colors shadow-sm">
                        <HandHeart size={40} className="text-[#C8102E] mx-auto mb-6" />
                        <h3 className="font-bold text-[#0A0A0A] text-xl mb-4">{t.kebajikanPage.list1Title}</h3>
                        <p className="text-[#64748B] text-sm leading-relaxed">
                            {t.kebajikanPage.list1Desc}
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white border text-center p-8 border-[#E2E8F0] hover:border-[#C8102E] transition-colors shadow-sm">
                        <Hospital size={40} className="text-[#C8102E] mx-auto mb-6" />
                        <h3 className="font-bold text-[#0A0A0A] text-xl mb-4">{t.kebajikanPage.list2Title}</h3>
                        <p className="text-[#64748B] text-sm leading-relaxed">
                            {t.kebajikanPage.list2Desc}
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white border text-center p-8 border-[#E2E8F0] hover:border-[#003087] transition-colors shadow-sm md:col-span-2 md:flex md:text-left md:items-center md:gap-8">
                        <ShieldPlus size={64} className="text-[#003087] flex-shrink-0 md:mx-0 mx-auto mb-6 md:mb-0" />
                        <div>
                            <h3 className="font-bold text-[#0A0A0A] text-xl mb-3">{t.kebajikanPage.list3Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.kebajikanPage.list3Desc}
                            </p>
                        </div>
                    </div>

                </div>

                <div className="max-w-5xl mx-auto px-6 mt-16 text-center">
                    <Link href="/programmes" className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] uppercase tracking-widest hover:text-[#C8102E] transition-colors">
                        <ArrowLeft size={16} /> {t.kebajikanPage.back}
                    </Link>
                </div>
            </section>
        </>
    );
}
