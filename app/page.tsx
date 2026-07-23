import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { LotusDivider } from "@/components/Lotus";

export const metadata: Metadata = {
  title: "Glowaura Life Center | Serdivan Sakarya Güzellik & Bakım Merkezi",
  description:
    "Serdivan'da güzellik ve bakım merkezi. Umex lazer epilasyon, hydrafacial, microblading, kalıcı makyaj, kirpik lifting ve bölgesel incelme uygulamaları. Randevu: 0552 798 04 54.",
};

const WHATSAPP_URL =
  "https://wa.me/905527980454?text=Merhaba%2C%20Glowaura%20Life%20Center'dan%20randevu%20almak%20istiyorum.";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LotusDivider id="d1" />
        <Services />
        <LotusDivider id="d2" />
        <Team />
        <LotusDivider id="d3" />
        <Gallery />
        <LotusDivider id="d4" />
        <Reviews />
        <LotusDivider id="d5" />
        <About />
        <LotusDivider id="d6" />
        <Contact />
      </main>
      <Footer />

      {/* Floating mobile-only WhatsApp FAB */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp üzerinden randevu al"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_2px_18px_rgba(229,184,79,0.35)] transition-transform duration-500 hover:scale-105 md:hidden"
      >
        <MessageCircle className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
      </a>
    </>
  );
}
