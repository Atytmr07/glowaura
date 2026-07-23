"use client";

import { motion } from "framer-motion";
import {
  Eyebrow,
  RingFrame,
  LotusStatic,
  revealContainer,
  revealChild,
} from "./Lotus";

/*
  OWNER NOTE — EKİP BÖLÜMÜ:
  1. Aşağıdaki kısa biyografileri lütfen gerçek biyografilerinizle değiştirin
     ve sahip olduğunuz sertifika / eğitim bilgilerini ekleyin.
  2. PLACEHOLDER portreleri gerçek fotoğraflarla değiştirin (aşağıda işaretli).
*/

const TEAM = [
  {
    name: "Hilal Erdem",
    role: "Kurucu & Uygulayıcı",
    bio: "Merkezimizin kurucu isimlerinden. Lazer ve cilt bakımı uygulamalarını bizzat yürütüyor; danışanlarımızın çoğu ilk randevusundan sonra düzenli olarak geri dönüyor.",
  },
  {
    name: "Ayşe Nur Alkan",
    role: "Kurucu & Uygulayıcı",
    bio: "Merkezimizin kurucu isimlerinden. Uygulama planlaması ve danışan takibinde çalışıyor; her seansın kişiye özel ilerlemesini birlikte planlıyoruz.",
  },
];

export default function Team() {
  return (
    <section id="ekibimiz" className="bg-ink px-5 py-28 md:px-8 md:py-40">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={revealChild} className="text-center">
          <Eyebrow id="team">Ekibimiz — 02</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light text-cream md:text-5xl">
            Merkezimizi yürüten iki isim
          </h2>
        </motion.div>

        {/* 50/50 split with a hairline between — stacked on mobile */}
        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-0 md:divide-x md:divide-hairline">
          {TEAM.map((member, i) => (
            <motion.article
              key={member.name}
              variants={revealChild}
              className="flex flex-col items-center px-0 text-center md:px-12"
            >
              {/* PLACEHOLDER PORTRAIT — gerçek fotoğrafla değiştirin.
                  Örn: <Image src="/team/hilal-erdem.jpg" alt={`${member.name} portresi`} ... /> */}
              <RingFrame gradientId={`ring-${i}`}>
                <div
                  role="img"
                  aria-label={`${member.name} portresi — fotoğraf yakında eklenecek`}
                  className="flex h-44 w-44 items-center justify-center bg-panel md:h-52 md:w-52"
                >
                  <LotusStatic
                    monochrome="rgba(240,238,233,0.18)"
                    className="h-10 w-20"
                  />
                </div>
              </RingFrame>

              <h3 className="mt-8 font-display text-3xl font-normal text-cream">
                {member.name}
              </h3>
              <p className="mt-2 font-body text-[11px] font-medium uppercase tracking-eyebrow text-gold">
                {member.role}
              </p>
              <p className="mt-5 max-w-sm font-body text-sm font-light leading-[1.8] text-muted">
                {member.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
