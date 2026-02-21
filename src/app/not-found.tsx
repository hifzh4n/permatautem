import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
            <div className="w-24 h-24 bg-[#F4F6F9] border-2 border-[#E2E8F0] rounded-full flex items-center justify-center mb-8">
                <Search size={36} className="text-[#003087]" />
            </div>
            <h1 className="font-black text-[#0A0A0A] text-6xl md:text-7xl tracking-tighter mb-4">
                404
            </h1>
            <h2 className="text-[#C8102E] font-bold text-xl md:text-2xl uppercase tracking-widest mb-6">
                Halaman Tidak Ditemui
            </h2>
            <p className="text-[#64748B] max-w-md mx-auto mb-10">
                Maaf, halaman yang anda cari mungkin telah dipadam, ditukar pautannya
                atau tidak wujud di dalam pelayan kami.
            </p>
            <Link
                href="/"
                className="px-6 py-3 bg-[#0A0A0A] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#C8102E] transition-colors"
            >
                Kembali ke Utama
            </Link>
        </div>
    );
}
