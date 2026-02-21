import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
    title: "Galeri PERMATA",
    description: "Sorotan memori, gambar program, dan arkib aktiviti Universiti Teknikal Malaysia Melaka.",
};

export default function GalleryPage() {
    return <GalleryClient />;
}
