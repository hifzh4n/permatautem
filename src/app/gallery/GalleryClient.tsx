"use client";

import Link from "next/link";
import { ChevronRight, Image as ImageIcon, Video, FolderHeart } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

/* ── Placeholder Data for Gallery ── */
const GALLERY_ALBUMS = [
    {
        id: "mkt-2026",
        title: "Malam Kebudayaan Terengganu",
        year: "2026",
        count: 45,
        type: "photo",
        featured: true
    },
    {
        id: "agm-15",
        title: "Mesyuarat Agung Tahunan ke-15",
        year: "2026",
        count: 24,
        type: "photo",
        featured: false
    },
    {
        id: "kasut-2026",
        title: "Karnival Sukan (KASUT)",
        year: "2026",
        count: 112,
        type: "photo",
        featured: false
    },
    {
        id: "ziarah-banjir",
        title: "Misi Bantuan Banjir Kemaman",
        year: "2025",
        count: 38,
        type: "photo",
        featured: false
    },
    {
        id: "dikir-barat",
        title: "Persembahan Dikir Barat FesKUM",
        year: "2025",
        count: 1,
        type: "video",
        featured: false
    },
    {
        id: "dinner-25",
        title: "Malam Apresiasi & Makan Malam",
        year: "2025",
        count: 86,
        type: "photo",
        featured: false
    }
];

export default function GalleryClient() {
    const { t } = useI18n();
    return (
        <>
            {/* ════════════════════════════════════════════
          PAGE HEADER
      ════════════════════════════════════════════ */}
            <section className="bg-white border-b border-[#E2E8F0] pt-20 pb-16 relative overflow-hidden">
                {/* Abstract Box Patterns */}
                <div className="absolute right-10 top-10 w-32 h-32 border-4 border-[#F4F6F9] pointer-events-none" />
                <div className="absolute right-24 top-20 w-16 h-16 border-4 border-[#C8102E]/10 pointer-events-none" />
                <div className="absolute right-5 top-32 w-24 h-24 bg-[#003087]/5 pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#64748B] mb-6">
                        <Link href="/" className="hover:text-[#003087] transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <span className="text-[#003087]">{t.nav.gallery}</span>
                    </div>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-[#C8102E]" />
                        <span className="text-[#C8102E] text-sm font-bold tracking-[0.2em] uppercase">
                            {t.galleryPage.badge}
                        </span>
                    </div>

                    <div className="max-w-2xl">
                        <h1 className="font-black text-[#003087] text-4xl md:text-5xl tracking-tight leading-tight">
                            {t.galleryPage.h1L1}<span className="text-[#C8102E]">{t.galleryPage.h1L2}</span>
                        </h1>
                        <p className="text-[#475569] text-sm mt-4 leading-relaxed">
                            {t.galleryPage.desc}
                        </p>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          MAIN GALLERY GRID
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-[#F4F6F9]">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Filters Placeholder */}
                    <div className="flex flex-wrap items-center gap-3 mb-10">
                        <button className="px-5 py-2 bg-[#003087] text-white text-xs font-bold tracking-widest uppercase transition-colors">
                            {t.galleryPage.filterAll}
                        </button>
                        <button className="px-5 py-2 bg-white border border-[#E2E8F0] text-[#475569] text-xs font-bold tracking-widest uppercase hover:border-[#003087] hover:text-[#003087] transition-colors">
                            {t.galleryPage.filterYear2026}
                        </button>
                        <button className="px-5 py-2 bg-white border border-[#E2E8F0] text-[#475569] text-xs font-bold tracking-widest uppercase hover:border-[#003087] hover:text-[#003087] transition-colors">
                            {t.galleryPage.filterYear2025}
                        </button>
                        <button className="px-5 py-2 bg-white border border-[#E2E8F0] text-[#475569] text-xs font-bold tracking-widest uppercase hover:border-[#003087] hover:text-[#003087] transition-colors flex items-center gap-2">
                            <Video size={14} /> {t.galleryPage.filterVideo}
                        </button>
                    </div>

                    <div className="flex flex-col gap-16">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {/* Map through the albums */}
                            {GALLERY_ALBUMS.map((album, i) => (
                                <div
                                    key={album.id}
                                    className={`group bg-white border relative overflow-hidden transition-all flex flex-col h-full
                    ${album.featured ? "border-[#C8102E] md:col-span-2 lg:col-span-2 shadow-md" : "border-[#E2E8F0] hover:border-[#003087]"}
                  `}
                                >
                                    {/* Image Placeholder Area */}
                                    <div className={`w-full bg-[#E2E8F0]/40 relative overflow-hidden flex-shrink-0
                    ${album.featured ? "aspect-[2/1]" : "aspect-[4/3]"}
                  `}>

                                        {/* Abstract placeholder visual */}
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-[#94A3B8]">
                                            {album.type === "video" ? (
                                                <Video size={48} className="mb-3 opacity-20" />
                                            ) : (
                                                <ImageIcon size={48} className="mb-3 opacity-20" />
                                            )}
                                            <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">
                                                {t.galleryPage.imageAlt}: {album.title}
                                            </span>
                                        </div>

                                        {/* Dark overlay on hover */}
                                        <div className="absolute inset-0 bg-[#003087]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                                            <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                                                <ChevronRight size={24} className="text-white ml-1" />
                                            </div>
                                            <span className="text-white text-xs font-bold uppercase tracking-widest mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-150">
                                                {t.galleryPage.openAlbum}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Info Area */}
                                    <div className={`p-6 flex-1 flex flex-col justify-center ${album.featured ? "md:p-8" : ""}`}>
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-[10px] font-black tracking-widest uppercase px-2 py-1 bg-[#F4F6F9] text-[#003087] border border-[#E2E8F0]">
                                                Tahun {album.year}
                                            </span>
                                            <div className="flex items-center gap-1.5 text-[#64748B] text-[10px] font-bold uppercase tracking-widest">
                                                <FolderHeart size={12} className="text-[#C8102E]" />
                                                {album.count} Item
                                            </div>
                                        </div>

                                        <h3 className={`font-bold text-[#0A0A0A] leading-tight group-hover:text-[#C8102E] transition-colors
                      ${album.featured ? "text-2xl" : "text-lg"}
                    `}>
                                            {album.title}
                                        </h3>
                                    </div>
                                </div>
                            ))}

                        </div>

                        <div className="text-center pb-8 pt-4 w-full">
                            <button className="px-8 py-3 w-full md:w-auto border-2 border-[#003087] text-[#003087] text-sm font-bold tracking-widest uppercase hover:bg-[#003087] hover:text-white transition-colors">
                                {t.galleryPage.loadMore}
                            </button>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}