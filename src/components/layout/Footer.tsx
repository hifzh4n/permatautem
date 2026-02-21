"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Youtube,
    Twitter,
    ExternalLink,
    ArrowRight,
} from "lucide-react";

import { useI18n } from "@/components/I18nProvider";

const QUICK_LINKS = [
    { labelKey: "aboutPermata", href: "/about/permata" },
    { labelKey: "visionMission", href: "/about/visi-misi" },
    { labelKey: "exco", href: "/about/exco" },
    { labelKey: "academic", href: "/programmes/akademik" },
    { labelKey: "welfare", href: "/programmes/kebajikan" },
    { labelKey: "news", href: "/news" },
];

const USEFUL_LINKS = [
    { labelKey: "usefulUtem", href: "https://www.utem.edu.my", external: true },
    { labelKey: "usefulPortal", href: "https://portal.utem.edu.my", external: true },
    { labelKey: "usefulLibrary", href: "https://library.utem.edu.my", external: true },
    { labelKey: "usefulEproc", href: "https://eproc.utem.edu.my", external: true },
    { labelKey: "usefulCareer", href: "https://careers.utem.edu.my", external: true },
    { labelKey: "usefulAlumni", href: "https://alumni.utem.edu.my", external: true },
];

const SOCIAL_LINKS = [
    { icon: Facebook, href: "https://www.facebook.com/utem.official", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/utem.official", label: "Instagram" },
    { icon: Youtube, href: "https://www.youtube.com/@utemtv", label: "YouTube" },
    { icon: Twitter, href: "https://x.com/utemofficial", label: "X / Twitter" },
];

export default function Footer() {
    const year = new Date().getFullYear();
    const { t } = useI18n();
    const [email, setEmail] = useState("");
    const [subscribeState, setSubscribeState] = useState<"idle" | "success" | "error">("idle");

    const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

        if (!isValid) {
            setSubscribeState("error");
            return;
        }

        setSubscribeState("success");
        setEmail("");
    };

    return (
        <footer className="bg-[#0A0A0A] text-white">
            {/* ── Accent top bar ── */}
            <div className="h-1 bg-gradient-to-r from-[#003087] via-[#C8102E] to-[#003087]" />

            {/* ── Newsletter / CTA strip ── */}
            <div className="bg-[#003087]">
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="font-black text-white text-lg uppercase tracking-wide">
                            {t.footer.stayConnected}
                        </h3>
                        <p className="text-[#93C5FD] text-sm mt-1">
                            {t.footer.subscribeText}
                        </p>
                    </div>
                    <form className="flex flex-col sm:flex-row gap-0 w-full md:w-auto" onSubmit={handleSubscribe} noValidate>
                        <input
                            type="email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                if (subscribeState !== "idle") {
                                    setSubscribeState("idle");
                                }
                            }}
                            placeholder={t.footer.emailPlaceholder}
                            aria-label={t.footer.emailPlaceholder}
                            className="flex-1 px-4 py-3 text-sm text-[#0A0A0A] bg-white border-0 outline-none placeholder:text-[#94A3B8] min-w-0"
                        />
                        <button
                            type="submit"
                            className="px-5 py-3 bg-[#C8102E] text-white text-xs font-bold tracking-widest uppercase hover:bg-[#9B0C23] transition-colors flex items-center gap-2 whitespace-nowrap"
                        >
                            {t.footer.subscribeBtn} <ArrowRight size={14} />
                        </button>
                    </form>
                    {subscribeState !== "idle" && (
                        <p
                            className={`w-full md:w-auto text-xs ${subscribeState === "error" ? "text-red-200" : "text-[#C7F9CC]"}`}
                            role="status"
                            aria-live="polite"
                        >
                            {subscribeState === "error" ? t.footer.subscribeError : t.footer.subscribeSuccess}
                        </p>
                    )}
                </div>
            </div>

            {/* ── Main footer grid ── */}
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* Column 1 — Brand */}
                <div className="lg:col-span-1">
                    {/* Logo placeholder */}
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
                            <Image src="/images/logo-permata.png" alt="Logo PERMATA UTeM" width={48} height={48} className="object-contain" />
                        </div>
                        <div className="leading-tight">
                            <div className="font-black text-white text-base tracking-tight uppercase">PERMATA</div>
                            <div className="font-semibold text-[#C8102E] text-[10px] tracking-widest uppercase">UTeM</div>
                        </div>
                    </div>

                    <p className="text-[#94A3B8] text-xs leading-relaxed mb-5">
                        {t.footer.desc}
                    </p>

                    {/* Social media icons */}
                    <div className="flex items-center gap-2">
                        {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="w-9 h-9 bg-[#1A1A2E] border border-[#2D3748] flex items-center justify-center text-[#94A3B8] hover:bg-[#003087] hover:text-white hover:border-[#003087] transition-all"
                            >
                                <Icon size={15} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Column 2 — Quick Links */}
                <div>
                    <h4 className="font-bold text-white text-xs tracking-widest uppercase mb-4 pb-2 border-b border-[#2D3748] relative">
                        <span className="after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:w-8 after:h-[2px] after:bg-[#C8102E]">
                            {t.footer.quickLinks}
                        </span>
                    </h4>
                    <ul className="space-y-2">
                        {QUICK_LINKS.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="flex items-center gap-2 text-xs text-[#94A3B8] hover:text-white hover:translate-x-1 transition-all group"
                                >
                                    <span className="w-1 h-1 bg-[#C8102E] flex-shrink-0 group-hover:w-2 transition-all" />
                                    {t.nav[link.labelKey as keyof typeof t.nav]}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 — Useful Links */}
                <div>
                    <h4 className="font-bold text-white text-xs tracking-widest uppercase mb-4 pb-2 border-b border-[#2D3748] relative">
                        <span className="after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:w-8 after:h-[2px] after:bg-[#C8102E]">
                            {t.footer.usefulLinks}
                        </span>
                    </h4>
                    <ul className="space-y-2">
                        {USEFUL_LINKS.map((link) => (
                            <li key={link.labelKey}>
                                <a
                                    href={link.href}
                                    target={link.external ? "_blank" : undefined}
                                    rel={link.external ? "noopener noreferrer" : undefined}
                                    className="flex items-center gap-2 text-xs text-[#94A3B8] hover:text-white transition-colors group"
                                >
                                    <span className="w-1 h-1 bg-[#003087] flex-shrink-0 group-hover:bg-[#C8102E] transition-colors" />
                                    {t.footer[link.labelKey as keyof typeof t.footer]}
                                    {link.external && <ExternalLink size={10} className="opacity-50" />}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 4 — Contact */}
                <div>
                    <h4 className="font-bold text-white text-xs tracking-widest uppercase mb-4 pb-2 border-b border-[#2D3748] relative">
                        <span className="after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:w-8 after:h-[2px] after:bg-[#C8102E]">
                            {t.footer.contactUs}
                        </span>
                    </h4>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <MapPin size={14} className="text-[#C8102E] mt-0.5 flex-shrink-0" />
                            <span className="text-xs text-[#94A3B8] leading-relaxed">
                                PERMATA UTeM,<br />
                                76100 Durian Tunggal,<br />
                                Melaka, Malaysia
                            </span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={14} className="text-[#C8102E] flex-shrink-0" />
                            <a
                                href="tel:+60633260000"
                                className="text-xs text-[#94A3B8] hover:text-white transition-colors"
                            >
                                +606-332 6000
                            </a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={14} className="text-[#C8102E] flex-shrink-0" />
                            <a
                                href="mailto:permata@utem.edu.my"
                                className="text-xs text-[#94A3B8] hover:text-white transition-colors"
                            >
                                permata@utem.edu.my
                            </a>
                        </li>
                    </ul>

                    {/* Google Maps link */}
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=2.3140221195173027,102.32104129470116"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 px-4 py-2 border border-[#2D3748] text-[10px] font-semibold tracking-widest uppercase text-[#94A3B8] hover:border-[#003087] hover:text-white transition-all group"
                    >
                        <MapPin size={12} className="group-hover:text-[#C8102E] transition-colors" />
                        {t.footer.viewMap}
                    </a>
                </div>
            </div>

            {/* ── Bottom bar ── */}
            <div className="border-t border-[#1A1A2E]">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-[#475569]">
                    <p>
                        © {year} <span className="font-semibold text-[#64748B]">PERMATA UTeM</span>. {t.footer.copyright}
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="/privacy" className="hover:text-white transition-colors">{t.footer.privacyPolicy}</Link>
                        <span className="text-[#2D3748]">|</span>
                        <Link href="/terms" className="hover:text-white transition-colors">{t.footer.termsOfUse}</Link>
                        <span className="text-[#2D3748]">|</span>
                        <Link href="/sitemap.xml" className="hover:text-white transition-colors">{t.footer.sitemap}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
