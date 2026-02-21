import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Calendar, ArrowLeft, Share2 } from "lucide-react";
import { DATA } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const article = DATA.news.find(n => n.id === resolvedParams.id);
    return {
        title: article ? `${article.title} | PERMATA UTeM` : "Berita | PERMATA UTeM",
        description: article?.excerpt || "Arkib Berita Universiti Teknikal Malaysia Melaka",
    };
}

export default async function DynamicNewsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const articleId = resolvedParams.id;
    const article = DATA.news.find(n => n.id === articleId);

    if (!article) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white text-center">
                <h1 className="text-2xl font-black text-[#0A0A0A] mb-4">Artikel Tidak Ditemui</h1>
                <Link href="/news" className="text-[#003087] font-bold uppercase hover:text-[#C8102E] transition-colors">
                    Kembali Ke Berita
                </Link>
            </div>
        );
    }

    return (
        <>
            <article className="bg-white min-h-screen pt-20 pb-20">
                <div className="max-w-4xl mx-auto px-6">

                    {/* Top navigation */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#64748B] mb-10">
                        <Link href="/" className="hover:text-[#003087] transition-colors">Utama</Link>
                        <ChevronRight size={12} />
                        <Link href="/news" className="hover:text-[#003087] transition-colors">Berita</Link>
                        <ChevronRight size={12} />
                        <span className="text-[#003087] truncate max-w-[200px] sm:max-w-none">{article.title}</span>
                    </div>

                    {/* Image for Article */}
                    <div className="w-full aspect-video bg-[#F4F6F9] border border-[#E2E8F0] mb-10 flex items-center justify-center overflow-hidden relative">
                        <Image src={article.thumbnail} alt={article.title} fill className="object-cover" />
                    </div>

                    <div className="flex items-center gap-4 mb-6">
                        <span className="px-3 py-1 bg-[#003087] text-white text-[10px] font-black tracking-widest uppercase">
                            {article.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-[#64748B] text-xs font-semibold">
                            <Calendar size={14} /> {article.date}
                        </div>
                    </div>

                    <h1 className="font-black text-[#0A0A0A] text-4xl md:text-5xl leading-tight tracking-tight mb-8 pb-8 border-b border-[#E2E8F0]">
                        {article.title}
                    </h1>

                    <div className="prose prose-lg prose-blue max-w-none text-[#475569] leading-relaxed mb-16">
                        <p>{article.excerpt}</p>
                        <p>
                            MELAKA — Universiti Teknikal Malaysia Melaka (UTeM) secara konsisten mengalu-alukan program-program
                            yang berteraskan pembangunan mahasiswa. Hari ini, melalui inisiatif artikel ini, Persatuan Mahasiswa
                            Anak Terengganu membuktikan lagi peranan proaktif mereka.
                        </p>
                        <p>
                            Sejajar dengan pelan taktikal persatuan bagi sesi pengajian tahun ini, aktiviti-aktiviti
                            sebegini tidak hanya memberi kesan positif ke atas resume pelajar, malah turut
                            mengukuhkan ikatan perpaduan (esprit de corps) dalam kalangan perantau yang menetap di negeri hang tuah ini.
                        </p>
                    </div>

                    {/* Bottom Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-[#E2E8F0]">
                        <Link href="/news" className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] uppercase tracking-widest hover:text-[#C8102E] transition-colors">
                            <ArrowLeft size={16} /> Kembali Ke Senarai Berita
                        </Link>

                        <button className="inline-flex items-center gap-2 px-5 py-2 border border-[#E2E8F0] text-[#64748B] text-xs font-bold uppercase tracking-widest hover:bg-[#F4F6F9] transition-colors">
                            <Share2 size={14} /> Kongsi Artikel
                        </button>
                    </div>

                </div>
            </article>
        </>
    );
}
