"use client";

import { motion } from "framer-motion";
import {
  Eyebrow,
  LotusStatic,
  revealContainer,
  revealChild,
} from "./Lotus";

const PILLS = [
  "Hijyen Odaklı Çalışma",
  "Kişiye Özel Planlama",
  "Her Gün 22:00'a Kadar",
];

export default function About() {
  return (
    <section
      id="hakkimizda"
      className="relative overflow-hidden bg-ink px-5 py-32 md:px-8 md:py-48"
    >
      {/* Very large, very faint outlined lotus watermark */}
      <LotusStatic
        monochrome="rgba(240,238,233,0.04)"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[150vw] max-w-none -translate-x-1/2 -translate-y-1/2 md:w-[80vw]"
      />

      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <motion.div variants={revealChild}>
          <Eyebrow id="about">Merkezimiz — 05</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light text-cream md:text-5xl">
            Sakin bir alan
          </h2>
        </motion.div>

        <motion.p
          variants={revealChild}
          className="mt-10 font-body text-base font-light leading-[1.9] text-cream/80 md:text-lg"
        >
          Glowaura Life Center, Serdivan&apos;da kendine vakit ayırmak
          isteyenler için kurulmuş bir güzellik ve bakım merkezi. Buyapı
          Centrum&apos;un ikinci katında, sokak trafiğinden uzak, sakin ve
          özel bir alandayız. Hijyen bizim için bir detay değil, çalışma
          şeklimizin temeli. Her uygulama öncesinde ihtiyacınızı birlikte
          konuşur, size uygun planı birlikte belirleriz.
        </motion.p>

        <motion.ul
          variants={revealChild}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {PILLS.map((pill) => (
            <li
              key={pill}
              className="rounded-full border border-hairline px-5 py-2.5 font-body text-xs font-light tracking-wide text-cream/70"
            >
              {pill}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
