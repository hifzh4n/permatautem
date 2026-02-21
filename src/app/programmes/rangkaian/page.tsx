"use client";

import Link from "next/link";
import { ChevronRight, Users, Trophy, Coffee, ArrowLeft } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";


export default function RangkaianPage() {
    const { t } = useI18n();
    return (
        <>
            <section className="bg-[#64748B] pt-20 pb-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#0A0A0A]/40" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-white/70 mb-8">
                        <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <Link href="/programmes" className="hover:text-white transition-colors">{t.nav.programmes}</Link>
                        <ChevronRight size={12} />
                        <span className="text-white">{t.nav.network}</span>
                    </div>
                    <Users size={48} className="text-[#C8102E] mb-6" />
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                        {t.rangkaianPage.h1L1} <span className="text-[#C8102E]">{t.rangkaianPage.h1L2}</span> <br className="hidden md:block" />
                        {t.rangkaianPage.h1L3}
                    </h1>
                    <p className="text-white/80 text-base leading-relaxed max-w-2xl">
                        {t.rangkaianPage.desc}
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-6">

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="p-8 border-2 border-[#F4F6F9] hover:border-[#003087] transition-colors group">
                            <Trophy size={40} className="text-[#003087] mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="font-black text-xl mb-3">{t.rangkaianPage.list1Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.rangkaianPage.list1Desc}
                            </p>
                        </div>

                        <div className="p-8 border-2 border-[#F4F6F9] hover:border-[#C8102E] transition-colors group">
                            <Users size={40} className="text-[#C8102E] mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="font-black text-xl mb-3">{t.rangkaianPage.list2Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.rangkaianPage.list2Desc}
                            </p>
                        </div>

                        <div className="p-8 border-2 border-[#F4F6F9] hover:border-[#0A0A0A] transition-colors group">
                            <Coffee size={40} className="text-[#0A0A0A] mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="font-black text-xl mb-3">{t.rangkaianPage.list3Title}</h3>
                            <p className="text-[#64748B] text-sm leading-relaxed">
                                {t.rangkaianPage.list3Desc}
                            </p>
                        </div>
                    </div>

                </div>

                <div className="max-w-6xl mx-auto px-6 mt-16 text-center">
                    <Link href="/programmes" className="inline-flex items-center gap-2 text-sm font-bold text-[#64748B] uppercase tracking-widest hover:text-[#0A0A0A] transition-colors">
                        <ArrowLeft size={16} /> {t.rangkaianPage.back}
                    </Link>
                </div>
            </section>
        </>
    );
}
