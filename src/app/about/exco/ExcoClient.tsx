"use client";

import Link from "next/link";
import { ChevronRight, Mail, ArrowRight } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

/* ── Placeholder Data for EXCO & Jawatankuasa ── */
const EXCO_CATEGORIES = [
    {
        category: "Biro Akademik & Kerjaya",
        description: "Memantau prestasi akademik ahli dan menganjurkan program berbentuk edukasi kerjaya.",
        members: [
            { name: "Muhammad Akmal", role: "Ketua Exco", course: "B. Kejuruteraan Elektrik", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Akmal&backgroundColor=transparent" },
            { name: "Nor Sabrina", role: "Timbalan Ketua Exco", course: "B. Sains Komputer", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sabrina&backgroundColor=transparent" },
            { name: "Hazim Iman", role: "Ahli Jawatankuasa", course: "B. Pengurusan Teknologi", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hazim&backgroundColor=transparent" },
            { name: "Siti Aishah", role: "Ahli Jawatankuasa", course: "Diploma Kej. Mekanikal", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aishah&backgroundColor=transparent" },
        ]
    },
    {
        category: "Biro Kebajikan & Tugas-Tugas Khas",
        description: "Menguruskan bantuan asnaf pelajar, lawatan hospital, khairat kematian, dan hal ehwal kecemasan.",
        members: [
            { name: "Ahmad Ziyad", role: "Ketua Exco", course: "Btek. Kejuruteraan Mekanikal", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ziyad&backgroundColor=transparent" },
            { name: "Norshakila", role: "Timbalan Ketua Exco", course: "B. Pengurusan Teknologi", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Norshakila&backgroundColor=transparent" },
            { name: "Faris Nazmi", role: "Ahli Jawatankuasa", course: "Btek. Kejuruteraan Pembuatan", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Faris&backgroundColor=transparent" },
            { name: "Ummu Hani", role: "Ahli Jawatankuasa", course: "B. Sains Komputer", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hani&backgroundColor=transparent" },
        ]
    },
    {
        category: "Biro Multimedia & Publisiti",
        description: "Menerajui penyampaian maklumat melalui poster, video rasmi, media sosial, dan penjenamaan korporat.",
        members: [
            { name: "Syarafina Izzati", role: "Ketua Exco", course: "B. Sains Komputer (Media Interaktif)", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Syarafina&backgroundColor=transparent" },
            { name: "Amiruddin", role: "Timbalan Ketua Exco", course: "B. Teknologi Maklumat", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amiruddin&backgroundColor=transparent" },
            { name: "Luqman Hakim", role: "Ahli Jawatankuasa", course: "Diploma TM", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Luqman&backgroundColor=transparent" },
        ]
    },
    {
        category: "Biro Sukan & Rekreasi",
        description: "Menganjurkan karnival sukan anak Terengganu, eksplorasi alam, dan program riadah mingguan.",
        members: [
            { name: "Tengku Daniel", role: "Ketua Exco", course: "B. Kejuruteraan Elektronik", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tengku&backgroundColor=transparent" },
            { name: "Fatin Nabila", role: "Timbalan Ketua Exco", course: "Btek. Kejuruteraan Elektrik", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatin&backgroundColor=transparent" },
            { name: "Amirul Syafiq", role: "Ahli Jawatankuasa", course: "B. Kejuruteraan Mekanikal", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=AmirulS&backgroundColor=transparent" },
        ]
    },
    {
        category: "Biro Kesenian & Kebudayaan",
        description: "Mengekalkan warisan budaya negeri seperti tarian dabus, zapin Terengganu, dan dikir barat.",
        members: [
            { name: "Nur Atiqah", role: "Ketua Exco", course: "B. Pengurusan Teknologi", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Atiqah&backgroundColor=transparent" },
            { name: "Wan Irfan", role: "Timbalan Ketua Exco", course: "B. Sains Komputer", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Irfan&backgroundColor=transparent" },
            { name: "Afiq Danial", role: "Ahli Jawatankuasa", course: "Diploma Kejuruteraan Elektrik", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Afiq&backgroundColor=transparent" },
        ]
    }
];

export default function ExcoClient() {
    const { t } = useI18n();
    return (
        <>
            {/* ════════════════════════════════════════════
          PAGE HEADER
      ════════════════════════════════════════════ */}
            <section className="bg-white border-b border-[#E2E8F0] pt-20 pb-16 relative">
                <div className="absolute right-0 top-0 w-1/2 h-full bg-[#F4F6F9] pointer-events-none skew-x-12 origin-top-right transform -translate-x-[20%]" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#64748B] mb-6">
                        <Link href="/" className="hover:text-[#003087] transition-colors">{t.nav.home}</Link>
                        <ChevronRight size={12} />
                        <Link href="/about" className="hover:text-[#003087] transition-colors">{t.nav.about}</Link>
                        <ChevronRight size={12} />
                        <span className="text-[#003087]">{t.nav.exco}</span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-1 w-12 bg-[#C8102E]" />
                                <span className="text-[#C8102E] text-sm font-bold tracking-[0.2em] uppercase">
                                    {t.excoPage.badge}
                                </span>
                            </div>
                            <h1 className="font-black text-[#003087] text-4xl md:text-5xl tracking-tight leading-tight">
                                {t.excoPage.h1L1}<span className="text-[#C8102E]">{t.excoPage.h1L2}</span>
                            </h1>
                            <p className="text-[#475569] text-sm mt-4 leading-relaxed">
                                {t.excoPage.desc}
                            </p>
                        </div>

                        <Link
                            href="/about/organisasi"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#003087] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#C8102E] transition-colors flex-shrink-0"
                        >
                            {t.excoPage.viewOrgChart} <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════
          DIRECTORY LISTING
      ════════════════════════════════════════════ */}
            <section className="py-20 bg-[#F4F6F9]">
                <div className="max-w-7xl mx-auto px-6 space-y-16">

                    {EXCO_CATEGORIES.map((category, index) => (
                        <div key={category.category} className="bg-white border border-[#E2E8F0] shadow-sm relative">
                            {/* Top Accent Strip */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#003087] to-[#C8102E]" />

                            <div className="p-8 md:p-10 border-b border-[#E2E8F0] bg-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div>
                                    <div className="text-[10px] font-black tracking-widest text-[#64748B] mb-2 uppercase">
                                        {t.excoPage.portfolioLabel} {index + 1}
                                    </div>
                                    <h2 className="font-black text-[#003087] text-2xl md:text-3xl mb-3">
                                        {category.category}
                                    </h2>
                                    <p className="text-[#475569] text-sm max-w-2xl leading-relaxed">
                                        {category.description}
                                    </p>
                                </div>
                                <div className="flex-shrink-0">
                                    <a
                                        href="mailto:permata@utem.edu.my"
                                        className="inline-flex items-center justify-center w-12 h-12 bg-[#F4F6F9] text-[#003087] border border-[#E2E8F0] hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-all"
                                        title={t.excoPage.contactTooltip}
                                    >
                                        <Mail size={18} />
                                    </a>
                                </div>
                            </div>

                            <div className="p-8 md:p-10 bg-white">
                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {category.members.map((member, mIndex) => (
                                        <div
                                            key={mIndex}
                                            className={`p-5 transition-all duration-300 border-l-2 group hover:-translate-y-1 hover:shadow-md
                        ${member.role === "Ketua Exco" ? "border-l-[#C8102E] bg-[#F8FAFC] hover:border-[#003087]" :
                                                    member.role === "Timbalan Ketua Exco" ? "border-l-[#003087] bg-white hover:border-[#C8102E]" : "border-l-[#E2E8F0] bg-white hover:border-[#003087]"
                                                }
                      `}
                                        >
                                            <div className="w-16 h-16 relative mb-3 flex items-end justify-center bg-transparent overflow-hidden">
                                                <img src={member.image} alt={member.name} className="w-full h-full object-contain object-bottom drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)] group-hover:scale-110 transition-transform duration-500" />
                                            </div>

                                            <div className={`text-[10px] font-black tracking-widest uppercase mb-1
                        ${member.role === "Ketua Exco" ? "text-[#C8102E]" : "text-[#003087]"}
                      `}>
                                                {member.role}
                                            </div>
                                            <h3 className="font-bold text-[#0A0A0A] text-sm leading-snug mb-2 group-hover:text-[#C8102E] transition-colors">
                                                {member.name}
                                            </h3>
                                            <p className="text-[#64748B] text-xs">
                                                {member.course}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* ════════════════════════════════════════════
          JOIN / VOLUNTEER CTA
      ════════════════════════════════════════════ */}
            <section className="bg-[#0A0A0A] py-16">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="font-black text-white text-3xl mb-4 tracking-tight">
                        Menjadi Sebahagian Daripada Jawatankuasa Kerja?
                    </h2>
                    <p className="text-[#94A3B8] text-sm mb-8 leading-relaxed max-w-2xl mx-auto">
                        Selain memegang jawatan utama, PERMATA sentiasa mengalu-alukan ahli-ahli yang ingin
                        menyumbang bakti sebagai <strong className="text-white">AJK Pelaksana (Crew)</strong> bagi program-program khusus sepanjang
                        semester. Bantu kami untuk terus aktif!
                    </p>
                    <Link
                        href="/programmes"
                        className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#C8102E] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#C8102E] transition-colors"
                    >
                        Lihat Takwim Program
                    </Link>
                </div>
            </section>

        </>
    );
}