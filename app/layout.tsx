import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Prism Peptides — Research-Grade Peptides & Bioregulators",
  description: "HPLC + MS verified peptides, bioregulators, and neuroactives for qualified laboratory researchers. ≥98% purity guaranteed. COA with every order.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
