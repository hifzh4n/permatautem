import type { Metadata } from "next";
import ProgrammesClient from "./ProgrammesClient";

export const metadata: Metadata = {
    title: "Program & Aktiviti",
    description: "Terokai pelbagai inisiatif, program sukarelawan, acara kebudayaan, dan pembangunan akademik PERMATA UTeM.",
};

export default function ProgrammesPage() {
    return <ProgrammesClient />;
}
