"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import {
  Eyebrow,
  LotusStatic,
  revealContainer,
  revealChild,
} from "./Lotus";

/*
  OWNER NOTE — GALERİ:
  Tüm kareler PLACEHOLDER'dır; merkezinizden gerçek ORTAM ve ATMOSFER
  fotoğraflarıyla değiştirin (uygulama odası, resepsiyon, cihazlar, detaylar).
  ÖNEMLİ: "Öncesi / sonrası" görseli KULLANMAYIN — mevzuata aykırıdır.
*/

type Frame = {
  chip: string;
  metal: "gold" | "platinum";
  alt: string;
  /** 12-col grid placement + aspect */
  className: string;
};

const FRAMES: Frame[] = [
  {
    chip: "MERKEZİMİZ",
    metal: "platinum",
    alt: "Glowaura Life Center resepsiyon alanı — sakin ve loş karşılama köşesi",
    className: "col-span-2 md:col-span-7 aspect-[4/3]",
  },
  {
    chip: "MICROBLADING",
    metal: "gold",
    alt: "Microblading uygulama köşesi — el işçiliği ekipman detayı",
    className: "col-span-1 md:col-span-5 aspect-[3/4] md:aspect-auto",
  },
  {
    chip: "LAZER",
    metal: "platinum",
    alt: "Umex lazer epilasyon cihazının bulunduğu uygulama odası",
    className: "col-span-1 md:col-span-4 aspect-[3/4]",
  },
  {
    chip: "HYDRAFACIAL",
    metal: "platinum",
    alt: "Hydrafacial cilt bakımı uygulama alanı — cihaz detayı",
    className: "col-span-2 md:col-span-4 aspect-[4/3] md:aspect-auto",
  },
  {
    chip: "KİRPİK LIFTING",
    metal: "gold",
    alt: "Kirpik lifting uygulama köşesi — bakım yatağı ve aydınlatma detayı",
    className: "col-span-1 md:col-span-4 aspect-[3/4]",
  },
];

function GalleryFrame({ frame }: { frame: Frame }) {
  const accent = frame.metal === "gold" ? "#E5B84F" : "#E1E0DB";
  return (
    <motion.figure
      variants={revealChild}
      className={`group relative overflow-hidden rounded-md border border-hairline bg-surface ${frame.className}`}
    >
      {/* PLACEHOLDER IMAGE — gerçek fotoğrafla değiştirin.
          Örn: <Image src="/galeri/....jpg" alt={frame.alt} fill className="object-cover" /> */}
      <div
        role="img"
        aria-label={frame.alt}
        className="flex h-full min-h-[220px] w-full items-center justify-center bg-gradient-to-br from-panel to-surface transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
      >
        <LotusStatic
          monochrome="rgba(240,238,233,0.12)"
          className="h-8 w-16"
        />
      </div>
      <figcaption
        className="absolute bottom-3 left-3 rounded-full border bg-black/60 px-3 py-1 font-body text-[10px] font-medium tracking-eyebrow backdrop-blur-sm"
        style={{ borderColor: `${accent}55`, color: accent }}
      >
        {frame.chip}
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  return (
    <section id="galeri" className="bg-ink px-5 py-28 md:px-8 md:py-40">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={revealChild} className="text-center">
          <Eyebrow id="gallery">Galeri — 03</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light text-cream md:text-5xl">
            Merkezimizden
          </h2>
        </motion.div>

        {/* Editorial asymmetric grid — 2 cols mobile, 12-col desktop */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:mt-20 md:grid-cols-12 md:gap-5">
          {FRAMES.map((frame) => (
            <GalleryFrame key={frame.chip} frame={frame} />
          ))}
        </div>

        <motion.p variants={revealChild} className="mt-14 text-center">
          <a
            href="https://www.instagram.com/glowauralifecenter"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Glowaura Life Center Instagram sayfası"
            className="inline-flex items-center gap-2.5 font-body text-sm font-light text-muted transition-colors duration-500 hover:text-gold"
          >
            <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            @glowauralifecenter
          </a>
        </motion.p>
      </motion.div>
    </section>
  );
}
