import type { Metadata } from "next";
import ExcoClient from "./ExcoClient";

export const metadata: Metadata = {
    title: "Senarai Exco & Jawatankuasa",
    description: "Kenali barisan kepimpinan Exco dan Majlis Tertinggi Universiti Teknikal Malaysia Melaka.",
};

export default function ExcoPage() {
    return <ExcoClient />;
}
