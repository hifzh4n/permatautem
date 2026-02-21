import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export const metadata = {
    title: "Dasar Privasi | PERMATA UTeM",
    description: "Dasar Privasi Universiti Teknikal Malaysia Melaka.",
};

export default function PrivacyPage() {
    return (
        <>
            <section className="bg-[#003087] pt-20 pb-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <div className="max-w-4xl mx-auto px-6 relative z-10">
                    <Breadcrumbs items={[{ label: "Dasar Privasi" }]} />
                    <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight mt-6 mb-4">
                        Dasar <span className="text-[#C8102E]">Privasi</span>
                    </h1>
                    <p className="text-[#93C5FD] text-sm leading-relaxed max-w-2xl">
                        Kemas kini terakhir: 24 Oktober 2025
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-6 prose prose-slate max-w-none">
                    <p className="lead text-[#64748B] text-lg font-medium">
                        Universiti Teknikal Malaysia Melaka ("kami", "kita", atau "persatuan") menghormati privasi anda dan komited untuk melindungi data peribadi anda.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">1. Pengumpulan Data Peribadi</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Data peribadi yang dikumpulkan oleh PERMATA UTeM mungkin merangkumi (tetapi tidak terhad kepada) nama penuh, nombor kad pengenalan, nombor matrik, alamat e-mel, nombor telefon, dan maklumat akademik anda semasa anda mendaftar sebagai ahli, menyertai program anjuran kami, atau berhubung dengan kami melalui mana-mana saluran komunikasi.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">2. Tujuan Penggunaan Data</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Kami menggunakan maklumat yang dikumpulkan untuk tujuan berikut:
                    </p>
                    <ul className="list-disc pl-6 text-[#475569] space-y-2 mb-6">
                        <li>Menguruskan pendaftaran dan status keahlian anda.</li>
                        <li>Memudahkan perhubungan dan penyampaian maklumat mengenai program atau aktiviti persatuan.</li>
                        <li>Menyelaras bantuan kebajikan dan hal ehwal mahasiswa Terengganu di UTeM.</li>
                        <li>Menyimpan rekod (database) ahli untuk kegunaan pengurusan dalaman PERMATA UTeM sahaja.</li>
                    </ul>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">3. Keselamatan dan Pendedahan</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Semua data peribadi yang diberikan adalah sulit dan dijaga mengikut tatacara standard keselamatan maklumat. Kami tidak akan menjual, menyewa, atau mendedahkan data anda kepada pihak ketiga (selain daripada urusan rasmi bersama pihak universiti atau agensi kerajaan yang berkaitan) tanpa kebenaran anda terlebih dahulu.
                    </p>

                    <h2 className="text-[#003087] font-black text-2xl mt-12 mb-4">4. Hak Anda</h2>
                    <p className="text-[#475569] leading-relaxed mb-6">
                        Anda mempunyai hak untuk memohon akses kepada data peribadi anda, membetulkan maklumat yang tidak tepat, atau memohon untuk mengeluarkan data anda daripada rekod kami dengan menghubungi Setiausaha Agung PERMATA UTeM.
                    </p>

                    <hr className="my-12 border-[#E2E8F0]" />

                    <p className="text-[#94A3B8] text-sm">
                        Sekiranya anda mempunyai sebarang persoalan tentang Dasar Privasi ini, sila <Link href="/contact" className="text-[#003087] hover:underline">hubungi kami</Link>.
                    </p>
                </div>
            </section>
        </>
    );
}
