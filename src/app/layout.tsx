import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://permatautem.com"),
  title: {
    default: "PERMATA UTeM — Universiti Teknikal Malaysia Melaka",
    template: "%s | PERMATA UTeM",
  },
  description:
    "PERMATA UTeM adalah persatuan pelajar di Universiti Teknikal Malaysia Melaka yang mewakili dan menyatukan mahasiswa asal Terengganu demi kemajuan, perpaduan, dan kejayaan bersama.",
  keywords: ["PERMATA", "UTeM", "Universiti Teknikal Malaysia Melaka", "mahasiswa", "Terengganu"],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "PERMATA UTeM — Universiti Teknikal Malaysia Melaka",
    description: "Mewakili dan menyatukan mahasiswa asal Terengganu di Universiti Teknikal Malaysia Melaka.",
    url: "/",
    siteName: "PERMATA UTeM",
    locale: "ms_MY",
    type: "website",
    images: [
      {
        url: "/images/logo-permata.png",
        width: 512,
        height: 512,
        alt: "PERMATA UTeM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PERMATA UTeM — Universiti Teknikal Malaysia Melaka",
    description: "Mewakili dan menyatukan mahasiswa asal Terengganu di Universiti Teknikal Malaysia Melaka.",
    images: ["/images/logo-permata.png"],
  },
};

import { I18nProvider } from "@/components/I18nProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms" className={poppins.variable} suppressHydrationWarning>
      <body className={`${poppins.className} antialiased`}>
        <I18nProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
