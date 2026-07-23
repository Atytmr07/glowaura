"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  Eyebrow,
  LotusGlyph,
  revealContainer,
  revealChild,
} from "./Lotus";

/* Real Google reviews — verbatim. */
const REVIEWS = [
  {
    name: "Esila Kınal",
    time: "6 ay önce",
    text: "Çok teşekkür ediyorum Hilal Hanım'a, lazer için gittim, çok memnunum. İyi ki!",
  },
  {
    name: "Aysun Taşkıngül",
    time: "1 yıl önce",
    text: "İlk açıldığı günden beri hizmet aldığım bu merkezden her açıdan çok memnunum. Bugüne kadar birçok yerden hizmet aldım ama bu kadar hijyenik bir yerle karşılaşmadım.",
  },
  {
    name: "Tuğba Kesmen",
    time: "6 ay önce",
    text: "Hilal'imin güler yüzlülüğüne, işindeki başarısına hayranım. Sonuçlar mükemmel ötesinde ♥️",
  },
];

export default function Reviews() {
  return (
    <section id="yorumlar" className="bg-ink px-5 py-28 md:px-8 md:py-40">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={revealChild} className="text-center">
          <Eyebrow id="reviews">Yorumlar — 04</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light text-cream md:text-5xl">
            Danışanlarımız ne diyor?
          </h2>
        </motion.div>

        {/* Stat header — the perfect score, made prominent */}
        <motion.div
          variants={revealChild}
          className="mt-14 flex flex-col items-center gap-3"
        >
          <p className="text-bi-metal font-display text-7xl font-light leading-none md:text-8xl">
            5.0
          </p>
          <div
            className="flex items-center gap-1.5"
            role="img"
            aria-label="5 üzerinden 5 yıldız"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-gold text-gold"
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="font-body text-sm font-light text-muted">
            22 Google değerlendirmesi
          </p>
        </motion.div>

        {/* Mobile: horizontal snap carousel · Desktop: 3-col grid */}
        <motion.ul
          variants={revealContainer}
          className="snap-carousel mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:mt-16 md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
        >
          {REVIEWS.map((review, i) => (
            <motion.li
              key={review.name}
              variants={revealChild}
              className="w-[82vw] max-w-sm shrink-0 snap-center rounded-lg border border-hairline bg-surface p-7 md:w-auto md:max-w-none md:shrink"
            >
              <LotusGlyph
                gradientId={`review-glyph-${i}`}
                className="h-4 w-8"
              />
              <blockquote className="mt-5 font-body text-sm font-light leading-[1.8] text-cream/90">
                {review.text}
              </blockquote>
              <footer className="mt-6 flex items-baseline justify-between gap-3">
                <cite className="font-display text-lg font-normal not-italic text-cream">
                  {review.name}
                </cite>
                <span className="font-body text-xs font-light text-muted">
                  {review.time}
                </span>
              </footer>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
