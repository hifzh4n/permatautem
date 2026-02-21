"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, BellRing, Loader2, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/I18nProvider";

export default function JoinPage() {
    const { t } = useI18n();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [email, setEmail] = useState("");
    const [formError, setFormError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmedEmail = email.trim();
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

        if (!isValid) {
            setFormError(t.joinPage.emailInvalid);
            return;
        }

        setFormError(null);
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 5000);
            setEmail("");
            (e.target as HTMLFormElement).reset();
        }, 1500);
    };

    return (
        <>
            <section className="bg-white min-h-[85vh] flex flex-col items-center justify-center py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #000 0px, #000 2px, transparent 2px, transparent 12px)" }} />

                <div className="max-w-2xl mx-auto px-6 text-center relative z-10">

                    <div className="w-24 h-24 bg-[#F4F6F9] border-2 border-[#E2E8F0] rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                        <Lock size={36} className="text-[#003087]" />
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black text-white text-[10px] font-black tracking-widest uppercase mb-6">
                        {t.joinPage.sessionBadge}
                    </div>

                    <h1 className="font-black text-[#0A0A0A] text-4xl md:text-5xl tracking-tight leading-tight mb-6">
                        {t.joinPage.h1L1}<span className="text-[#C8102E]">{t.joinPage.h1L2}</span>
                    </h1>

                    <p className="text-[#64748B] text-base leading-relaxed mb-10 max-w-xl mx-auto">
                        {t.joinPage.desc}
                    </p>

                    <div className="bg-[#F4F6F9] border border-[#E2E8F0] p-8 md:p-10 text-left relative min-h-[160px]">
                        {isSuccess ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F4F6F9] text-center p-6 animate-in fade-in zoom-in duration-300">
                                <CheckCircle2 size={36} className="text-[#003087] mb-3" />
                                <h3 className="font-bold text-[#0A0A0A] text-lg mb-1">{t.joinPage.successTitle}</h3>
                                <p className="text-[#64748B] text-sm">{t.joinPage.successDesc}</p>
                            </div>
                        ) : (
                            <div className={`transition-opacity duration-300 ${isSubmitting ? "opacity-50 pointer-events-none" : ""}`}>
                                <h3 className="font-bold text-[#0A0A0A] text-lg mb-2 flex items-center gap-2">
                                    <BellRing size={20} className="text-[#C8102E]" /> {t.joinPage.waitlistTitle}
                                </h3>
                                <p className="text-[#64748B] text-sm mb-6">
                                    {t.joinPage.waitlistDesc}
                                </p>

                                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" noValidate>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(event) => {
                                            setEmail(event.target.value);
                                            if (formError) {
                                                setFormError(null);
                                            }
                                        }}
                                        placeholder={t.joinPage.emailPlaceholder}
                                        className="flex-1 bg-white border border-[#E2E8F0] px-4 py-3.5 text-sm focus:outline-none focus:border-[#003087]"
                                        required
                                        disabled={isSubmitting}
                                    />
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="min-w-[160px] flex items-center justify-center px-6 py-3.5 bg-[#003087] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#C8102E] transition-colors disabled:opacity-70"
                                    >
                                        {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : t.joinPage.notifyBtn}
                                    </button>
                                </form>
                                {formError && <p className="text-[#C8102E] text-xs mt-3" role="alert">{formError}</p>}
                            </div>
                        )}
                    </div>

                    <div className="mt-12">
                        <Link href="/" className="text-[#003087] text-sm font-bold uppercase tracking-widest hover:text-[#C8102E] transition-colors inline-block border-b-2 border-transparent hover:border-[#C8102E] pb-1">
                            {t.joinPage.backHome}
                        </Link>
                    </div>

                </div>
            </section>
        </>
    );
}
