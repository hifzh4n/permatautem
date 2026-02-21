"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/components/I18nProvider";
import {
  GraduationCap,
  Trophy,
  Users,
  BookOpen,
  ArrowRight,
  Star,
  ChevronRight,
  Award,
  FlaskConical,
  Globe,
  Calendar,
  Newspaper,
  Heart,
  Handshake,
  Megaphone,
  Lock,
} from "lucide-react";

/* ── Localized arrays dynamically defined in component ── */

export default function HomePage() {
  const { t } = useI18n();

  /* ── Localized Data ── */
  const STATS = [
    { value: "500+", label: t.home.stats.p1, icon: Users },
    { value: "10+", label: t.home.stats.p2, icon: Trophy },
    { value: "50+", label: t.home.stats.p3, icon: Calendar },
    { value: "20+", label: t.home.stats.p4, icon: Star },
  ];

  const PROGRAMMES = [
    { icon: BookOpen, title: t.home.progs.p1Title, description: t.home.progs.p1Desc, href: "/programmes/akademik", tag: t.home.progs.p1Tag },
    { icon: Heart, title: t.home.progs.p2Title, description: t.home.progs.p2Desc, href: "/programmes/kebajikan", tag: t.home.progs.p2Tag },
    { icon: Megaphone, title: t.home.progs.p3Title, description: t.home.progs.p3Desc, href: "/programmes/budaya", tag: t.home.progs.p3Tag },
    { icon: Globe, title: t.home.progs.p4Title, description: t.home.progs.p4Desc, href: "/programmes/rangkaian", tag: t.home.progs.p4Tag },
  ];

  const PILLARS = [
    { icon: Star, label: t.home.pillars.p1Label, desc: t.home.pillars.p1Desc },
    { icon: Handshake, label: t.home.pillars.p2Label, desc: t.home.pillars.p2Desc },
    { icon: Heart, label: t.home.pillars.p3Label, desc: t.home.pillars.p3Desc },
    { icon: Award, label: t.home.pillars.p4Label, desc: t.home.pillars.p4Desc },
  ];

  const NEWS = [
    {
      date: "20 Feb 2026",
      category: t.home.news.n1Category,
      title: t.home.news.n1Title,
      excerpt: t.home.news.n1Desc,
      href: "/news/malam-kebudayaan-2026",
    },
    {
      date: "10 Feb 2026",
      category: t.home.news.n2Category,
      title: t.home.news.n2Title,
      excerpt: t.home.news.n2Desc,
      href: "/news/bantuan-kewangan-2026",
    },
    {
      date: "01 Feb 2026",
      category: t.home.news.n3Category,
      title: t.home.news.n3Title,
      excerpt: t.home.news.n3Desc,
      href: "/news/mesyuarat-agung-2026",
    },
  ];

  const PARTNERS = [
    { name: "UTeM", logo: "/images/partners/utem.svg" },
    { name: "Majlis Perwakilan Pelajar UTeM", logo: "/images/partners/mpp-utem.svg" },
    { name: "Kerajaan Negeri Terengganu", logo: "/images/partners/kerajaan-terengganu.svg" },
    { name: "Yayasan Terengganu", logo: "/images/partners/yayasan-terengganu.svg" },
    { name: "Pejabat Hal Ehwal Pelajar UTeM", logo: "/images/partners/hep-utem.svg" },
  ];

  return (
    <>
      {/* ════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════ */}
      <section className="relative bg-[#003087] overflow-hidden min-h-[90vh] flex items-center">
        {/* Background geometric shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -right-32 -top-32 w-[600px] h-[600px] bg-[#0047BB]/30 rotate-12" />
          <div className="absolute -left-24 -bottom-24 w-[400px] h-[400px] bg-[#001F5C]/60" />
          <div className="absolute right-1/4 bottom-0 w-1 h-full bg-[#C8102E]/20" />
          <div className="absolute left-1/3 top-0 w-px h-full bg-white/5" />
          {/* Grid lines */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Red accent strip on left */}
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C8102E]" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-0.5 w-12 bg-[#C8102E]" />
              <span className="text-[#93C5FD] text-xs font-semibold tracking-[0.3em] uppercase">
                {t.home.badgeDesc.split(",")[1]?.trim() || t.home.badgeDesc}
              </span>
            </div>

            <h1 className="font-black text-white text-5xl lg:text-6xl leading-none tracking-tight mb-6">
              {t.home.heroTitle1}
              <span className="text-[#C8102E]">{t.home.heroTitleAccent}</span>
              <br />
              {t.home.heroTitle2}
              <br />
              {t.home.heroTitle3}
            </h1>

            <p className="text-[#93C5FD]/90 text-base leading-relaxed max-w-lg mb-10">
              {t.home.heroDesc}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/about"
                className="px-7 py-3.5 bg-[#C8102E] text-white text-sm font-bold tracking-widest uppercase hover:bg-[#9B0C23] transition-colors flex items-center gap-2"
              >
                {t.home.btnKnowUs} <ArrowRight size={16} />
              </Link>
              <Link
                href="/join"
                className="px-7 py-3.5 border-2 border-white/30 text-white text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-[#003087] transition-colors"
              >
                {t.home.btnJoinUs}
              </Link>
            </div>
          </div>

          {/* Right — hero visual card */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 border border-white/10" />
            <div className="bg-[#001F5C] border border-white/10 p-8 relative">
              {/* Top accent */}
              <div className="h-1 bg-gradient-to-r from-[#C8102E] to-[#003087] -mx-8 -mt-8 mb-8" />

              <div className="grid grid-cols-2 gap-4">
                {STATS.map(({ value, label, icon: Icon }) => (
                  <div
                    key={label}
                    className="bg-[#003087]/50 border border-white/10 p-5 group hover:border-[#C8102E] transition-colors"
                  >
                    <Icon size={20} className="text-[#C8102E] mb-3" />
                    <div className="font-black text-white text-3xl leading-none mb-1">
                      {value}
                    </div>
                    <div className="text-[#93C5FD] text-[11px] font-medium uppercase tracking-wide">
                      {label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 border border-white/10 p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#C8102E] flex items-center justify-center flex-shrink-0">
                  <Star size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">
                    {t.home.badgeTitle}
                  </div>
                  <div className="text-[#93C5FD] text-xs mt-0.5">
                    {t.home.badgeDesc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ════════════════════════════════════════════
          STATS BAR (mobile fallback)
      ════════════════════════════════════════════ */}
      <section className="bg-white border-b border-[#E2E8F0] lg:hidden">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map(({ value, label, icon: Icon }) => (
            <div key={label} className="text-center">
              <Icon size={20} className="text-[#C8102E] mx-auto mb-2" />
              <div className="font-black text-[#003087] text-3xl leading-none mb-1">{value}</div>
              <div className="text-[#64748B] text-[11px] font-medium uppercase tracking-wide">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════
          ABOUT STRIP
      ════════════════════════════════════════════ */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-0.5 w-10 bg-[#C8102E]" />
              <span className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase">
                {t.home.whoWeAreBadge}
              </span>
            </div>
            <h2 className="font-black text-[#003087] text-4xl leading-tight tracking-tight mb-5">
              {t.home.whoWeAreTitle1}
              <span className="text-[#C8102E]">{t.home.whoWeAreTitleAccent}</span>
              {t.home.whoWeAreTitle2}
            </h2>
            <p className="text-[#475569] text-sm leading-relaxed mb-4">
              {t.home.whoWeAreDesc1}
            </p>
            <p className="text-[#475569] text-sm leading-relaxed mb-8">
              {t.home.whoWeAreDesc2}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] hover:text-[#C8102E] transition-colors group"
            >
              {t.home.whoWeAreLink}
              <ChevronRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

          {/* Right — pillars grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#E2E8F0] border border-[#E2E8F0]">
            {PILLARS.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="bg-white p-6 group hover:bg-[#003087] hover:text-white transition-colors cursor-default"
              >
                <div className="w-10 h-10 bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center mb-4 group-hover:bg-[#C8102E] group-hover:border-[#C8102E] transition-colors">
                  <Icon size={18} className="text-[#003087] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-[#003087] text-sm mb-2 group-hover:text-white transition-colors">
                  {label}
                </h3>
                <p className="text-[#64748B] text-xs leading-relaxed group-hover:text-[#93C5FD] transition-colors">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          PROGRAMMES
      ════════════════════════════════════════════ */}
      <section className="bg-[#F4F6F9] py-20 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-0.5 w-10 bg-[#C8102E]" />
                <span className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase">
                  {t.home.programsBadge}
                </span>
              </div>
              <h2 className="font-black text-[#003087] text-4xl leading-tight tracking-tight">
                {t.home.programsTitle}
              </h2>
            </div>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] border-b-2 border-[#003087] pb-0.5 hover:text-[#C8102E] hover:border-[#C8102E] transition-colors"
            >
              {t.home.programsLink} <ArrowRight size={14} />
            </Link>
          </div>

          {/* Programme cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E2E8F0] border border-[#E2E8F0]">
            {PROGRAMMES.map(({ icon: Icon, title, description, href, tag }, i) => (
              <Link
                key={title}
                href={href}
                className="bg-white p-7 flex flex-col group hover:bg-[#003087] transition-all relative overflow-hidden"
              >
                {/* Tag */}
                <span className="absolute top-4 right-4 text-[9px] font-black tracking-widest uppercase px-2 py-0.5 bg-[#F4F6F9] text-[#64748B] group-hover:bg-[#C8102E] group-hover:text-white transition-colors">
                  {tag}
                </span>

                {/* Icon box */}
                <div className="w-12 h-12 bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center mb-5 group-hover:bg-[#C8102E] group-hover:border-[#C8102E] transition-colors">
                  <Icon size={20} className="text-[#003087] group-hover:text-white transition-colors" />
                </div>

                {/* Number */}
                <div className="font-black text-[#E2E8F0] text-5xl leading-none absolute bottom-6 right-5 group-hover:text-white/10 transition-colors select-none">
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3 className="font-bold text-[#003087] text-base mb-3 group-hover:text-white transition-colors">
                  {title}
                </h3>
                <p className="text-[#64748B] text-xs leading-relaxed mb-5 group-hover:text-[#93C5FD] transition-colors flex-1">
                  {description}
                </p>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#003087] group-hover:text-[#C8102E] transition-colors">
                  {t.home.learnMore} <ChevronRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CTA BANNER — RECRUITMENT CLOSED
      ════════════════════════════════════════════ */}
      <section className="bg-[#C8102E] relative overflow-hidden">
        {/* Diagonal overlay to signal "closed" */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        {/* Subtle diagonal stripes */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #fff 0px, #fff 1px, transparent 1px, transparent 12px)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-14 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <GraduationCap size={40} className="text-white/30 flex-shrink-0 hidden md:block" />
            <div>
              {/* "Closed" badge */}
              <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 bg-black/30 border border-white/20 text-white/80 text-[10px] font-black tracking-widest uppercase">
                <Lock size={10} />
                {t.home.closedBadge}
              </div>
              <h2 className="font-black text-white/80 text-3xl tracking-tight leading-tight line-through decoration-white/40">
                {t.home.closedTitle}
              </h2>
              <p className="text-red-200/70 text-sm mt-2">
                {t.home.closedDesc}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 flex-shrink-0 items-start sm:items-center">
            {/* Disabled / locked register button */}
            <div className="relative group cursor-not-allowed">
              <div className="px-7 py-3.5 bg-white/30 text-white/50 text-sm font-black tracking-widest uppercase flex items-center gap-2 select-none border border-white/20">
                <Lock size={14} />
                {t.home.closedAction}
              </div>
              {/* Tooltip on hover */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black/80 text-white text-[11px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {t.home.closedActionHover}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black/80" />
              </div>
            </div>


            <Link
              href="/contact"
              className="px-7 py-3.5 border-2 border-white/40 text-white text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-colors"
            >
              {t.home.contactUs}
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          NEWS & EVENTS
      ════════════════════════════════════════════ */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-0.5 w-10 bg-[#C8102E]" />
                <span className="text-[#C8102E] text-xs font-bold tracking-[0.3em] uppercase">
                  {t.home.newsBadge}
                </span>
              </div>
              <h2 className="font-black text-[#003087] text-4xl leading-tight tracking-tight">
                {t.home.newsTitle}
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#003087] border-b-2 border-[#003087] pb-0.5 hover:text-[#C8102E] hover:border-[#C8102E] transition-colors"
            >
              {t.home.newsLink} <ArrowRight size={14} />
            </Link>
          </div>

          {/* News cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2E8F0] border border-[#E2E8F0]">
            {NEWS.map(({ date, category, title, excerpt, href }, i) => (
              <Link
                key={title}
                href={href}
                className="bg-white flex flex-col group hover:bg-[#F4F6F9] transition-colors relative"
              >
                {/* Red top bar */}
                <div className="h-1 bg-[#E2E8F0] group-hover:bg-[#C8102E] transition-colors" />

                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-black tracking-widest uppercase px-2 py-1 bg-[#003087] text-white">
                      {category}
                    </span>
                    <div className="flex items-center gap-1.5 text-[#94A3B8] text-[11px]">
                      <Calendar size={11} />
                      {date}
                    </div>
                  </div>

                  <h3 className="font-bold text-[#003087] text-base leading-snug mb-3 group-hover:text-[#C8102E] transition-colors">
                    {title}
                  </h3>

                  <p className="text-[#64748B] text-xs leading-relaxed flex-1 mb-5">
                    {excerpt}
                  </p>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#003087] group-hover:text-[#C8102E] transition-colors">
                    {t.home.readMore} <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          PARTNERS / SUPPORTED BY
      ════════════════════════════════════════════ */}
      <section className="bg-[#F4F6F9] border-y border-[#E2E8F0] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#64748B]">
              {t.home.partnersLabel}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="border border-[#E2E8F0] bg-white p-4 md:p-5 hover:border-[#003087] transition-colors"
              >
                <div className="relative w-full h-14 md:h-16 mb-3">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 45vw, (max-width: 1200px) 30vw, 18vw"
                  />
                </div>
                <p className="text-[10px] md:text-[11px] font-bold tracking-wide text-[#475569] text-center leading-snug">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          QUICK CONTACT
      ════════════════════════════════════════════ */}
      <section className="bg-[#003087] py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-0.5 w-10 bg-[#C8102E]" />
            <span className="text-[#93C5FD] text-xs font-bold tracking-[0.3em] uppercase">
              {t.home.contactUs}
            </span>
            <div className="h-0.5 w-10 bg-[#C8102E]" />
          </div>
          <h2 className="font-black text-white text-4xl tracking-tight mb-4">
            {t.home.quickContactTitle}
          </h2>
          <p className="text-[#93C5FD] text-sm mb-8 max-w-lg mx-auto">
            {t.home.quickContactDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-7 py-3.5 bg-[#C8102E] text-white text-sm font-black tracking-widest uppercase hover:bg-[#9B0C23] transition-colors flex items-center gap-2"
            >
              <Newspaper size={16} /> {t.home.quickContactBtn}
            </Link>
            <a
              href="mailto:permata@utem.edu.my"
              className="px-7 py-3.5 border-2 border-white/30 text-white text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-colors"
            >
              permata@utem.edu.my
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
