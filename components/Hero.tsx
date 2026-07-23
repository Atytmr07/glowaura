"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { LotusDraw, EASE } from "./Lotus";

const WHATSAPP_URL =
  "https://wa.me/905527980454?text=Merhaba%2C%20Glowaura%20Life%20Center'dan%20randevu%20almak%20istiyorum.";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

export default function Hero() {
  return (
    <header
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink px-5 pb-16 pt-28 text-center"
    >
      {/* A single, very soft radial glow behind the lotus — the only light source */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[32%] h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(229,184,79,0.10) 0%, rgba(225,224,219,0.05) 40%, transparent 70%)",
        }}
      />

      {/* The signature moment: the lotus draws itself open */}
      <LotusDraw className="relative h-24 w-48 md:h-32 md:w-64" />

      <motion.p
        {...fade(1.6)}
        className="mt-10 font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted"
      >
        Serdivan · Sakarya — Güzellik &amp; Bakım Merkezi
      </motion.p>

      <motion.h1
        {...fade(1.8)}
        className="mt-6 max-w-3xl font-display font-light leading-[1.15] text-cream"
        style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)" }}
      >
        Kendine ayırdığın zaman,{" "}
        <em className="text-bi-metal not-italic">en iyi bakımdır.</em>
      </motion.h1>

      <motion.p
        {...fade(2.0)}
        className="mt-7 max-w-xl font-body text-base font-light leading-[1.8] text-muted md:text-lg"
      >
        Umex lazer, hydrafacial, microblading ve kişiye özel bakım
        protokolleri — sakin ve hijyenik bir ortamda.
      </motion.p>

      <motion.div
        {...fade(2.2)}
        className="mt-10 flex w-full max-w-md flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp üzerinden randevu al"
          className="sheen w-full rounded-md bg-gold px-8 py-4 font-body text-sm font-medium text-ink sm:w-auto"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
          Randevu Al
        </motion.a>
        <motion.a
          href="#uygulamalar"
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector("#uygulamalar")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label="Uygulamalar bölümüne git"
          className="w-full rounded-md border border-platinum/40 px-8 py-4 font-body text-sm font-light text-platinum transition-colors duration-500 hover:border-platinum sm:w-auto"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        >
          Uygulamaları Gör
        </motion.a>
      </motion.div>

      {/* Trust strip */}
      <motion.ul
        {...fade(2.4)}
        className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-body text-xs font-light tracking-wide text-muted"
      >
        <li className="flex items-center gap-2">
          <Star
            className="h-3.5 w-3.5 fill-gold text-gold"
            aria-hidden="true"
          />
          <span>5.0 · 22 Google değerlendirmesi</span>
        </li>
        <li aria-hidden="true" className="hidden h-3 w-px bg-hairline sm:block" />
        <li>Hijyen Önceliğimiz</li>
        <li aria-hidden="true" className="hidden h-3 w-px bg-hairline sm:block" />
        <li>Buyapı Centrum, Kat 2</li>
      </motion.ul>
    </header>
  );
}
