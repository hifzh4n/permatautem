"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

import { useI18n } from "@/components/I18nProvider";

const NAV_LINKS = [
  { tKey: "home", href: "/" },
  {
    tKey: "about",
    href: "/about",
    children: [
      { tKey: "aboutPermata", href: "/about/permata" },
      { tKey: "visionMission", href: "/about/visi-misi" },
      { tKey: "orgChart", href: "/about/organisasi" },
      { tKey: "exco", href: "/about/exco" },
    ],
  },
  {
    tKey: "programmes",
    href: "/programmes",
    children: [
      { tKey: "academic", href: "/programmes/akademik" },
      { tKey: "welfare", href: "/programmes/kebajikan" },
      { tKey: "culture", href: "/programmes/budaya" },
      { tKey: "network", href: "/programmes/rangkaian" },
    ],
  },
  { tKey: "news", href: "/news" },
  { tKey: "gallery", href: "/gallery" },
  { tKey: "contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { t, locale, setLocale } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ── Top bar ── */}
      <div className="bg-[#003087] text-white text-xs py-2 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="tracking-wide font-medium opacity-90">
            {t.footer.desc.split(".")[0]}
          </span>
          <div className="flex items-center gap-6 opacity-90">
            <span>📞 +606-332 6000</span>
            <span>✉ permata@utem.edu.my</span>
            <span>📍 Kampus PERMATA, UTeM, Melaka</span>
            <div className="flex items-center gap-2 border-l border-white/20 pl-6 ml-2">
              <button
                onClick={() => setLocale("ms")}
                aria-label="Set language to Bahasa Melayu"
                className={`transition-colors ${locale === "ms" ? "font-bold text-white" : "text-white/50 hover:text-white"}`}
              >
                MS
              </button>
              <span className="text-white/20">|</span>
              <button
                onClick={() => setLocale("en")}
                aria-label="Set language to English"
                className={`transition-colors ${locale === "en" ? "font-bold text-white" : "text-white/50 hover:text-white"}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Header ── */}
      <header className="bg-white border-b-2 border-[#003087] sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-18 py-3">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105">
                <Image src="/images/logo-permata.png" alt="Logo PERMATA UTeM" width={48} height={48} className="object-contain" />
              </div>
              <div className="leading-tight">
                <div className="font-black text-[#003087] text-base tracking-tight uppercase">
                  PERMATA
                </div>
                <div className="font-semibold text-[#C8102E] text-[10px] tracking-widest uppercase">
                  UTeM
                </div>
                <div className="font-medium text-[#64748B] text-[9px] tracking-wide hidden sm:block">
                  {t.footer.desc.split(".")[0]}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div
                    key={link.href}
                    className="relative group"
                    onMouseEnter={() => setOpenDropdown(link.href)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 py-5 text-sm font-semibold tracking-wide uppercase transition-colors border-b-[3px] border-transparent
                        ${isActive(link.href)
                          ? "border-b-[#C8102E] text-[#003087]"
                          : "text-[#1A1A2E] hover:text-[#003087] hover:border-b-[#003087]"
                        }`}
                    >
                      {t.nav[link.tKey as keyof typeof t.nav]}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openDropdown === link.href ? "rotate-180" : ""}`}
                      />
                    </button>

                    {/* Dropdown */}
                    <div
                      className={`absolute top-full left-0 w-52 bg-white border border-[#E2E8F0] shadow-xl z-50 transition-all duration-200
                        ${openDropdown === link.href ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}`}
                    >
                      <div className="h-0.5 bg-[#C8102E]" />
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-3 text-xs font-medium text-[#1A1A2E] hover:bg-[#F4F6F9] hover:text-[#003087] hover:pl-6 transition-all border-b border-[#E2E8F0] last:border-0"
                        >
                          {t.nav[child.tKey as keyof typeof t.nav]}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-5 text-sm font-semibold tracking-wide uppercase transition-colors border-b-[3px]
                      ${isActive(link.href)
                        ? "border-b-[#C8102E] text-[#003087]"
                        : "border-transparent text-[#1A1A2E] hover:text-[#003087] hover:border-b-[#003087]"
                      }`}
                  >
                    {t.nav[link.tKey as keyof typeof t.nav]}
                  </Link>
                )
              )}

              {/* CTA Button */}
              <Link
                href="/join"
                className="ml-4 px-5 py-2 bg-[#F4F6F9] text-[#64748B] border border-[#E2E8F0] text-xs font-bold tracking-widest uppercase hover:text-[#0A0A0A] hover:bg-[#E2E8F0] transition-colors"
              >
                {t.nav.closedRegistration}
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#003087] hover:bg-[#F4F6F9] transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Panel ── */}
      <div
        className={`lg:hidden fixed top-0 right-0 bottom-0 w-80 bg-white z-[60] shadow-2xl transform transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Mobile header */}
        <div className="bg-[#003087] px-5 py-4 flex items-center justify-between">
          <div className="text-white font-black text-sm tracking-wide uppercase">
            PERMATA UTeM
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-white hover:bg-white/20 p-1 transition-colors"
            aria-label="Close mobile menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Red accent */}
        <div className="h-1 bg-[#C8102E]" />

        {/* Mobile Language Switcher */}
        <div className="flex bg-[#F4F6F9] border-b border-[#E2E8F0] p-2">
          <button
            onClick={() => { setLocale("ms"); setMobileOpen(false); }}
            className={`flex-1 py-2 text-[10px] font-bold tracking-widest uppercase text-center ${locale === "ms" ? "text-white bg-[#003087]" : "text-[#64748B] hover:text-[#0A0A0A]"} transition-colors`}
          >
            BM
          </button>
          <button
            onClick={() => { setLocale("en"); setMobileOpen(false); }}
            className={`flex-1 py-2 text-[10px] font-bold tracking-widest uppercase text-center ${locale === "en" ? "text-white bg-[#003087]" : "text-[#64748B] hover:text-[#0A0A0A]"} transition-colors`}
          >
            ENG
          </button>
        </div>

        {/* Mobile links */}
        <nav className="flex flex-col overflow-y-auto h-full pb-20">
          {NAV_LINKS.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-5 py-4 text-sm font-semibold tracking-wide uppercase border-b border-[#E2E8F0] transition-colors
                  ${isActive(link.href)
                    ? "bg-[#F4F6F9] text-[#003087] border-l-4 border-l-[#C8102E]"
                    : "text-[#1A1A2E] hover:bg-[#F4F6F9] hover:text-[#003087]"
                  }`}
              >
                {t.nav[link.tKey as keyof typeof t.nav]}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-8 py-3 text-xs font-medium text-[#64748B] border-b border-[#E2E8F0] hover:bg-[#F4F6F9] hover:text-[#003087] transition-colors"
                >
                  — {t.nav[child.tKey as keyof typeof t.nav]}
                </Link>
              ))}
            </div>
          ))}

          <div className="px-5 pt-6">
            <Link
              href="/join"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 bg-[#F4F6F9] text-[#64748B] border border-[#E2E8F0] text-sm font-bold tracking-widest uppercase hover:text-[#0A0A0A] hover:bg-[#E2E8F0] transition-colors"
            >
              {t.nav.closedRegistration}
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-[55]"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
