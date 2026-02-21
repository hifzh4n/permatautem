import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
    title: "Syarat Penggunaan | PERMATA UTeM",
    description: "Syarat Penggunaan Universiti Teknikal Malaysia Melaka.",
};

export default function TermsPage() {
    return (
        <>
            <section className="bg-[#003087] pt-20 pb-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <Breadcrumbs items={[{ label: "Syarat Penggunaan" }]} />
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mt-6 mb-4">
                        Syarat <span className="text-[#C8102E]">Penggunaan</span>
                    </h1>
                    <p className="text-[#93C5FD] text-sm leading-relaxed max-w-2xl">
                        Kemas kini terakhir: 24 Oktober 2025
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-6 prose prose-slate max-w-none">
                    <p className="lead text-[#64748B] text-lg font-medium">
                        Sila baca Terma dan Syarat Penggunaan ini dengan teliti sebelum menggunakan laman web PERMATA UTeM. Dengan mengakses dan menggunakan laman ini, anda dianggap bersetuju untuk terikat dengan syarat-syarat di bawah.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">1. Penerimaan Syarat</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Dengan menggunakan laman web rasmi Universiti Teknikal Malaysia Melaka (dirujuk sebagai "Laman"), anda bersetuju sepenuhnya dengan semua Terma dan Syarat Penggunaan yang dinyatakan di sini. Jika anda tidak bersetuju dengan syarat ini, anda disyorkan untuk tidak menggunakan perkhidmatan Laman ini.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">2. Harta Intelek</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Semua kandungan, bahan rekabentuk, grafik, teks, imej, logo dan perisian pada Laman ini adalah hak milik PERMATA UTeM dan dilindungi oleh undang-undang harta intelek Malaysia. Sebarang penggunaan tanpa kebenaran bertulis, pengeluaran semula, atau penyebaran semula dilarang sama sekali.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">3. Tanggungjawab Pengguna</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Anda bersetuju untuk tidak menggunakan Laman bagi tujuan yang menyalahi undang-undang universiti (UTeM) mahupun negara. Anda tidak dibenarkan:
                    </p>
                    <ul className="list-disc pl-6 text-[#475569] space-y-2 mb-6">
                        <li>Memuat naik kandungan berunsurkan fitnah, ancaman, gangguan atau perkara yang tidak senonoh.</li>
                        <li>Mengganggu operasi sistem keselamatan komputer dan rangkaian pelayan Laman ini.</li>
                        <li>Menyebar pautan spam, virus dan kod niat jahat.</li>
                    </ul>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">4. Penafian Liabiliti</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        PERMATA UTeM tidak akan bertanggungjawab terhadap sebarang kerugian atau kerosakan (langsung mahupun tidak langsung) yang timbul akibat daripada penggunaan anda terhadap mana-mana kandungan maklumat di Laman ini.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">5. Perubahan Terma</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        PERMATA UTeM berhak untuk mengubah, mengubah suai atau mengemas kini Terma dan Syarat Penggunaan ini pada bila-bila masa menurut budi bicaranya tanpa memberi sebarang notis awal.
                    </p>

                    <hr className="my-12 border-[#E2E8F0]" />

                    <p className="text-[#94A3B8] text-sm">
                        Jika anda mempunyai kemusykilan berkenaan terma ini, sila berhubung terus di halaman <Link href="/contact" className="text-[#003087] hover:underline">Hubungi Kami</Link>.
                    </p>
                </div>
            </section>
        </>
    );
}
