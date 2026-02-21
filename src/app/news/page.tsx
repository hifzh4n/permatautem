"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Calendar, Search, Newspaper } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { DATA } from "@/lib/data";
import { useI18n } from "@/components/I18nProvider";

export default function NewsPage() {
    const { t } = useI18n();
    const [searchQuery, setSearchQuery] = useState("");

    // Filter news based on title or category
    const filteredNews = DATA.news.filter(news =>
        news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        news.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const featuredNews = filteredNews.length > 0 ? filteredNews[0] : null;
    const remainingNews = filteredNews.slice(1);

    return (
        <>
            <section className="bg-[#0A0A0A] pt-20 pb-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full border-l border-white/5 skew-x-12 transform origin-bottom" />
                <div className="absolute top-0 right-[20%] w-px h-full bg-gradient-to-b from-transparent via-[#C8102E]/30 to-transparent skew-x-12 transform origin-bottom" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <Breadcrumbs items={[{ labelKey: "news" }]} />

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-3 mb-4 mt-6">
                                <div className="h-1 w-12 bg-[#C8102E]" />
                                <span className="text-[#94A3B8] text-sm font-bold tracking-[0.2em] uppercase">
                                    {t.newsPage.badge}
                                </span>
                            </div>
                            <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight">
                                {t.newsPage.h1L1}<span className="text-[#C8102E]">{t.newsPage.h1L2}</span>
                            </h1>
                        </div>

                        <div className="relative w-full md:w-80">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t.newsPage.searchPlaceholder}
                                className="w-full bg-[#1A1A1A] border border-[#333] text-white text-sm px-4 py-3 outline-none focus:border-[#C8102E] transition-colors"
                            />
                            <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B]" />
                        </div>
                    </div>
                </div>
            </section>

            {featuredNews && (
                <section className="bg-white py-12 border-b border-[#E2E8F0]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-[#C8102E] mb-6">
                            <Newspaper size={14} /> {t.newsPage.featuredLabel}
                        </div>

                        <Link href={`/news/${featuredNews.id}`} className="group block">
                            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                                <div className="w-full aspect-[16/9] lg:aspect-[4/3] bg-[#F4F6F9] border border-[#E2E8F0] relative overflow-hidden group-hover:border-[#003087] transition-colors">
                                    <Image src={featuredNews.thumbnail} alt={featuredNews.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-[#003087]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>

                                <div>
                                    <div className="flex items-center gap-3 mb-4 text-xs font-semibold text-[#64748B]">
                                        <span className="px-3 py-1 bg-[#003087] text-white tracking-widest uppercase text-[10px]">
                                            {featuredNews.category}
                                        </span>
                                        <div className="flex items-center gap-1.5 border-l border-[#E2E8F0] pl-3">
                                            <Calendar size={12} /> {featuredNews.date}
                                        </div>
                                    </div>
                                    <h2 className="text-3xl lg:text-4xl font-black text-[#003087] leading-tight mb-5 group-hover:text-[#C8102E] transition-colors">
                                        {featuredNews.title}
                                    </h2>
                                    <p className="text-[#475569] text-base leading-relaxed mb-8">
                                        {featuredNews.excerpt}
                                    </p>
                                    <div className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] border-b-2 border-transparent pb-0.5 group-hover:text-[#C8102E] group-hover:border-[#C8102E] transition-all tracking-widest uppercase">
                                        {t.newsPage.readMore} <ChevronRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            <section className="bg-[#F4F6F9] py-20 relative min-h-[50vh]">
                <div className="max-w-7xl mx-auto px-6">
                    {searchQuery ? (
                        <h3 className="font-black text-[#0A0A0A] text-xl mb-10">
                            {t.newsPage.searchResultPrefix} <span className="text-[#C8102E]">"{searchQuery}"</span>
                        </h3>
                    ) : (
                        <h3 className="font-black text-[#003087] text-2xl uppercase tracking-wide mb-10">
                            {t.newsPage.archiveTitle}
                        </h3>
                    )}

                    {remainingNews.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {remainingNews.map((news) => (
                                <Link key={news.id} href={`/news/${news.id}`} className="bg-white border border-[#E2E8F0] group hover:-translate-y-1 transition-transform hover:shadow-lg flex flex-col">
                                    <div className="w-full aspect-[16/10] bg-[#E2E8F0]/50 relative border-b border-[#E2E8F0] overflow-hidden">
                                        <Image src={news.thumbnail} alt={news.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-[#003087]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    <div className="p-6 md:p-8 flex flex-col flex-1">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-[9px] font-black tracking-widest uppercase px-2 py-1 bg-[#F4F6F9] text-[#003087] border border-[#E2E8F0]">
                                                {news.category}
                                            </span>
                                            <div className="flex items-center gap-1.5 text-[#94A3B8] text-[10px] font-semibold">
                                                <Calendar size={11} />
                                                {news.date}
                                            </div>
                                        </div>

                                        <h3 className="font-bold text-[#003087] text-lg leading-snug mb-3 group-hover:text-[#C8102E] transition-colors line-clamp-2">
                                            {news.title}
                                        </h3>

                                        <p className="text-[#64748B] text-xs leading-relaxed mb-6 flex-1 line-clamp-3">
                                            {news.excerpt}
                                        </p>

                                        <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#003087] group-hover:text-[#C8102E] transition-colors mt-auto uppercase tracking-widest">
                                            {t.newsPage.readShort} <ChevronRight size={12} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        !featuredNews && (
                            <div className="text-center py-20">
                                <p className="text-[#64748B] text-lg">{t.newsPage.noResults}</p>
                            </div>
                        )
                    )}

                    {(!searchQuery) && (
                        <div className="mt-16 flex justify-center gap-2">
                            <button className="w-10 h-10 flex items-center justify-center border border-[#E2E8F0] bg-white text-[#94A3B8] cursor-not-allowed">
                                <ChevronRight size={16} className="rotate-180" />
                            </button>
                            <button className="w-10 h-10 flex items-center justify-center border border-[#003087] bg-[#003087] text-white font-bold text-sm">
                                1
                            </button>
                            <button className="w-10 h-10 flex items-center justify-center border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#003087] transition-colors font-bold text-sm">
                                2
                            </button>
                            <button className="w-10 h-10 flex items-center justify-center border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#003087] transition-colors font-bold text-sm">
                                3
                            </button>
                            <button className="w-10 h-10 flex items-center justify-center border border-[#E2E8F0] bg-white text-[#003087] hover:border-[#003087] transition-colors">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
