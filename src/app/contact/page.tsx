"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle2, Loader2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { useI18n } from "@/components/I18nProvider";

export default function ContactPage() {
    const { t } = useI18n();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);

        const email = String(formData.get("email") || "").trim();
        const topic = String(formData.get("topic") || "").trim();
        const message = String(formData.get("message") || "").trim();

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!emailValid || !topic || message.length < 10) {
            setFormError(t.contactPage.sendMessageDesc);
            return;
        }

        setFormError(null);
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 5000);
            form.reset();
        }, 1500);
    };

    return (
        <>
            <section className="bg-[#003087] pt-20 pb-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#C8102E]/20 rounded-full blur-[80px] pointer-events-none translate-y-1/2 translate-x-1/3" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <Breadcrumbs items={[{ labelKey: "contact" }]} />

                    <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-12 bg-[#C8102E]" />
                        <span className="text-[#93C5FD] text-sm font-bold tracking-[0.2em] uppercase">
                            {t.contactPage.badge}
                        </span>
                    </div>

                    <div className="max-w-2xl">
                        <h1 className="font-black text-white text-4xl md:text-5xl tracking-tight leading-tight">
                            {t.contactPage.h1L1} <span className="text-[#C8102E]">{t.contactPage.h1L2}</span>
                        </h1>
                        <p className="text-[#93C5FD] text-sm mt-4 leading-relaxed">
                            {t.contactPage.desc}
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-[#F4F6F9] py-20 border-b border-[#E2E8F0]">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12 lg:gap-16">

                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h2 className="font-black text-[#003087] text-3xl mb-4 tracking-tight">{t.contactPage.officialInfo}</h2>
                            <p className="text-[#64748B] text-sm leading-relaxed mb-8">
                                {t.contactPage.officialInfoDesc}
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex gap-4 p-6 bg-white border border-[#E2E8F0] hover:border-[#003087] transition-colors group">
                                <div className="w-12 h-12 flex-shrink-0 bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center group-hover:bg-[#003087] transition-colors">
                                    <MapPin size={20} className="text-[#003087] group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0A0A0A] text-sm mb-1 uppercase tracking-widest">{t.contactPage.address}</h3>
                                    <p className="text-[#64748B] text-sm leading-relaxed">
                                        {t.contactPage.addressLine1}<br />
                                        {t.contactPage.addressLine2}<br />
                                        {t.contactPage.addressLine3}<br />
                                        {t.contactPage.addressLine4}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-6 bg-white border border-[#E2E8F0] hover:border-[#003087] transition-colors group">
                                <div className="w-12 h-12 flex-shrink-0 bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center group-hover:bg-[#003087] transition-colors">
                                    <Phone size={20} className="text-[#003087] group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0A0A0A] text-sm mb-1 uppercase tracking-widest">{t.contactPage.phone}</h3>
                                    <p className="text-[#64748B] text-sm leading-relaxed mb-1">{t.contactPage.phoneSec}</p>
                                    <p className="text-[#64748B] text-sm leading-relaxed">{t.contactPage.phonePres}</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-6 bg-white border border-[#E2E8F0] hover:border-[#C8102E] transition-colors group">
                                <div className="w-12 h-12 flex-shrink-0 bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center group-hover:bg-[#C8102E] transition-colors">
                                    <Mail size={20} className="text-[#003087] group-hover:text-white transition-colors" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#0A0A0A] text-sm mb-1 uppercase tracking-widest">{t.contactPage.email}</h3>
                                    <a href="mailto:permata@utem.edu.my" className="text-[#003087] hover:text-[#C8102E] font-medium text-sm transition-colors block mb-1">
                                        permata@utem.edu.my
                                    </a>
                                    <a href="mailto:admin@permatautem.com" className="text-[#003087] hover:text-[#C8102E] font-medium text-sm transition-colors block">
                                        admin@permatautem.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-[#003087] text-white border-l-4 border-[#C8102E]">
                            <div className="flex items-center gap-2 mb-3">
                                <Clock size={16} className="text-[#93C5FD]" />
                                <h3 className="font-bold text-sm tracking-widest uppercase">{t.contactPage.officeHours}</h3>
                            </div>
                            <ul className="text-sm text-[#93C5FD] space-y-2">
                                <li className="flex justify-between">
                                    <span>{t.contactPage.weekdaysLabel}</span>
                                    <span className="text-white font-medium">{t.contactPage.weekdaysHours}</span>
                                </li>
                                <li className="flex justify-between">
                                    <span>{t.contactPage.weekendLabel}</span>
                                    <span className="text-white font-medium opacity-60">{t.contactPage.weekendHours}</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <div className="bg-white border border-[#E2E8F0] p-8 md:p-12 shadow-sm relative">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#003087] to-[#C8102E]" />

                            <div className="flex items-center gap-3 mb-8">
                                <MessageSquare size={24} className="text-[#C8102E]" />
                                <h2 className="font-black text-[#003087] text-2xl tracking-tight">{t.contactPage.sendMessage}</h2>
                            </div>

                            {isSuccess ? (
                                <div className="text-center py-12 px-6">
                                    <div className="w-16 h-16 bg-[#F4F6F9] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#E2E8F0]">
                                        <CheckCircle2 size={32} className="text-[#003087]" />
                                    </div>
                                    <h3 className="font-black text-[#0A0A0A] text-xl mb-2 tracking-tight">{t.contactPage.successTitle}</h3>
                                    <p className="text-[#64748B] text-sm">
                                        {t.contactPage.successDesc}
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                                    {formError && (
                                        <p className="text-sm text-[#C8102E]" role="alert">
                                            {formError}
                                        </p>
                                    )}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-widest">
                                                {t.contactPage.formName} <span className="text-[#C8102E]">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                placeholder={t.contactPage.formNamePlaceholder}
                                                className="w-full bg-[#F4F6F9] border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#003087] focus:bg-white transition-colors"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="studentId" className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-widest">
                                                {t.contactPage.formStudentId}
                                            </label>
                                            <input
                                                type="text"
                                                id="studentId"
                                                name="studentId"
                                                placeholder={t.contactPage.formStudentIdPlaceholder}
                                                className="w-full bg-[#F4F6F9] border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#003087] focus:bg-white transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-widest">
                                                {t.contactPage.formEmail} <span className="text-[#C8102E]">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                placeholder={t.contactPage.formEmailPlaceholder}
                                                className="w-full bg-[#F4F6F9] border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#003087] focus:bg-white transition-colors"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="topic" className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-widest">
                                                {t.contactPage.formTopic} <span className="text-[#C8102E]">*</span>
                                            </label>
                                            <select
                                                id="topic"
                                                name="topic"
                                                className="w-full bg-[#F4F6F9] border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#003087] focus:bg-white transition-colors appearance-none cursor-pointer"
                                                required
                                            >
                                                <option value="">{t.contactPage.formTopicPlaceholder}</option>
                                                <option value="membership">{t.contactPage.formTopicMembership}</option>
                                                <option value="welfare">{t.contactPage.formTopicWelfare}</option>
                                                <option value="program">{t.contactPage.formTopicProgram}</option>
                                                <option value="complaint">{t.contactPage.formTopicComplaint}</option>
                                                <option value="other">{t.contactPage.formTopicOther}</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-widest">
                                            {t.contactPage.formMessage} <span className="text-[#C8102E]">*</span>
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={6}
                                            placeholder={t.contactPage.formMessagePlaceholder}
                                            className="w-full bg-[#F4F6F9] border border-[#E2E8F0] px-4 py-3 text-sm focus:outline-none focus:border-[#003087] focus:bg-white transition-colors resize-y"
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="pt-2">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full md:w-auto px-8 py-4 bg-[#C8102E] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#9B0C23] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:pointer-events-none"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    {t.contactPage.formSubmitting} <Loader2 size={16} className="animate-spin" />
                                                </>
                                            ) : (
                                                <>
                                                    {t.contactPage.formSubmit} <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>
                                        <p className="text-[#94A3B8] text-xs mt-4">
                                            {t.contactPage.privacyNote}
                                        </p>
                                    </div>
                                </form>
                            )}

                        </div>
                    </div>

                </div>
            </section>

            <section className="bg-white py-12 border-t border-[#E2E8F0]">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="font-black text-[#0A0A0A] text-2xl mb-6 tracking-tight flex items-center gap-2">
                        <MapPin size={24} className="text-[#C8102E]" /> {t.contactPage.mapTitle}
                    </h2>
                    <div className="w-full h-[400px] bg-[#F4F6F9] border border-[#E2E8F0] overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11985.441113098522!2d102.31681!3d2.313889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d1e442bb590209%3A0xeae06cdaec7e6bc7!2sUniversiti%20Teknikal%20Malaysia%20Melaka%20(UTeM)!5e0!3m2!1sen!2smy!4v1700000000000!5m2!1sen!2smy"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </section>
        </>
    );
}
