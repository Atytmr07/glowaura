"use client";

import { motion } from "framer-motion";
import {
  Feather,
  Eye,
  Zap,
  Droplets,
  Syringe,
  Sun,
  Waves,
  MessageCircle,
} from "lucide-react";
import { Eyebrow, revealContainer, revealChild } from "./Lotus";

const WHATSAPP_URL =
  "https://wa.me/905527980454?text=Merhaba%2C%20Glowaura%20Life%20Center'dan%20randevu%20almak%20istiyorum.";

type Service = {
  icon: React.ElementType;
  name: string;
  line: string;
};

/* GOLD — el işçiliği (hand-craft aesthetics) */
const HANDCRAFT: Service[] = [
  {
    icon: Feather,
    name: "Microblading & Kalıcı Makyaj",
    line: "Kaş ve yüz hatlarına yönelik, ince el işçiliğiyle uygulanan kalıcı makyaj çalışması.",
  },
  {
    icon: Eye,
    name: "Kirpik Lifting",
    line: "Doğal kirpiklerin kıvrımını belirginleştirmeye yönelik bakım uygulaması.",
  },
];

/* PLATINUM — cihaz & protokol (device & protocol treatments) */
const DEVICE: Service[] = [
  {
    icon: Zap,
    name: "Umex Lazer Epilasyon",
    line: "Umex cihazıyla, cilt tipine göre planlanan seanslar hâlinde uygulanan epilasyon.",
  },
  {
    icon: Droplets,
    name: "Hydrafacial",
    line: "Cildin derinlemesine temizlenmesine ve nemlendirilmesine yönelik cihazlı bakım.",
  },
  {
    icon: Syringe,
    name: "Mezoterapi",
    line: "Cilt bakımını desteklemek amacıyla kişiye özel planlanan bir uygulama.",
  },
  {
    icon: Sun,
    name: "Leke Protokolü",
    line: "Cilt tonu görünümüne yönelik, seanslar hâlinde ilerleyen bakım protokolü.",
  },
  {
    icon: Waves,
    name: "Bölgesel İncelme",
    line: "Bölgesel görünüme yönelik, kişiye özel planlanan cihazlı bakım seansları.",
  },
];

function ServiceRow({
  service,
  metal,
}: {
  service: Service;
  metal: "gold" | "platinum";
}) {
  const Icon = service.icon;
  const accent = metal === "gold" ? "#E5B84F" : "#A8A6A0";
  return (
    <motion.li variants={revealChild} className="group relative">
      {/* thin top border grows in from the centre outward on hover */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-px w-0 -translate-x-1/2 transition-all duration-700 ease-out group-hover:w-full"
        style={{ backgroundColor: accent }}
      />
      <div
        className="flex items-start gap-4 rounded-md border bg-white/40 p-5 transition-colors duration-700 md:p-6"
        style={{
          borderColor:
            metal === "gold"
              ? "rgba(184,145,47,0.25)"
              : "rgba(168,166,160,0.35)",
        }}
      >
        <Icon
          className="mt-0.5 h-5 w-5 shrink-0"
          strokeWidth={1.25}
          style={{ color: metal === "gold" ? "#B8912F" : "#7C7A74" }}
          aria-hidden="true"
        />
        <div>
          <h3 className="font-display text-xl font-medium text-surface">
            {service.name}
          </h3>
          <p className="mt-1.5 font-body text-sm font-light leading-[1.8] text-[#5B574F]">
            {service.line}
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export default function Services() {
  return (
    /* The ONE light section — a single moment of pearl gives the black page rhythm */
    <section id="uygulamalar" className="bg-pearl px-5 py-28 md:px-8 md:py-40">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={revealChild} className="text-center">
          <Eyebrow id="services" light>
            Uygulamalar — 01
          </Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light text-surface md:text-5xl">
            Uygulamalarımız
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-body text-base font-light leading-[1.8] text-[#6B665E]">
            Her uygulama, ihtiyacınızı birlikte konuştuktan sonra kişiye özel
            planlanır.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-10">
          {/* GOLD group — El İşçiliği */}
          <motion.article variants={revealChild}>
            <h3 className="flex items-center gap-3 font-body text-[11px] font-medium uppercase tracking-eyebrow text-gold-deep">
              <span
                aria-hidden="true"
                className="h-px w-8"
                style={{ backgroundColor: "#B8912F" }}
              />
              El İşçiliği
            </h3>
            <motion.ul
              variants={revealContainer}
              className="mt-6 flex flex-col gap-4"
            >
              {HANDCRAFT.map((s) => (
                <ServiceRow key={s.name} service={s} metal="gold" />
              ))}
            </motion.ul>
          </motion.article>

          {/* PLATINUM group — Cihaz & Protokol */}
          <motion.article variants={revealChild}>
            <h3 className="flex items-center gap-3 font-body text-[11px] font-medium uppercase tracking-eyebrow text-[#7C7A74]">
              <span
                aria-hidden="true"
                className="h-px w-8"
                style={{ backgroundColor: "#A8A6A0" }}
              />
              Cihaz &amp; Protokol
            </h3>
            <motion.ul
              variants={revealContainer}
              className="mt-6 flex flex-col gap-4"
            >
              {DEVICE.map((s) => (
                <ServiceRow key={s.name} service={s} metal="platinum" />
              ))}
            </motion.ul>
          </motion.article>
        </div>

        {/*
          COMPLIANCE NOTE FOR OWNER:
          Bu yasal uyarı metnini yayına almadan önce güncel Sağlık Bakanlığı /
          reklam kurulu gerekliliklerine göre teyit ettiriniz.
        */}
        <motion.p
          variants={revealChild}
          className="mx-auto mt-16 max-w-2xl text-center font-body text-xs font-light leading-[1.8] text-[#8C877F]"
        >
          Uygulamalarımız kişiye özel planlanır; sonuçlar kişiden kişiye
          değişiklik gösterebilir. Sağlık durumunuza dair endişeleriniz varsa
          uygulama öncesinde hekiminize danışmanız önerilir.
        </motion.p>

        <motion.p variants={revealChild} className="mt-10 text-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp üzerinden yazın"
            className="inline-flex items-center gap-2 font-display text-xl font-normal italic text-surface transition-colors duration-500 hover:text-gold-deep"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Size uygun protokolü birlikte belirleyelim — WhatsApp&apos;tan yazın
            <span aria-hidden="true">→</span>
          </a>
        </motion.p>
      </motion.div>
    </section>
  );
}
