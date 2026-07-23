"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone, Clock, Instagram } from "lucide-react";
import { Eyebrow, revealContainer, revealChild } from "./Lotus";

const WHATSAPP_URL =
  "https://wa.me/905527980454?text=Merhaba%2C%20Glowaura%20Life%20Center'dan%20randevu%20almak%20istiyorum.";

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Ba%C4%9Flar+Cd.+No:107+Buyap%C4%B1+Centrum+Serdivan+Sakarya&output=embed";

export default function Contact() {
  return (
    <section id="iletisim" className="bg-ink px-5 py-28 md:px-8 md:py-40">
      <motion.div
        variants={revealContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={revealChild} className="text-center">
          <Eyebrow id="contact">İletişim — 06</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light text-cream md:text-5xl">
            Randevunuzu oluşturalım
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-14">
          {/* Left — info list */}
          <motion.div variants={revealChild} className="flex flex-col">
            <ul className="flex flex-col gap-7">
              <li className="flex items-start gap-4">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-platinum-deep"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                    Adres
                  </h3>
                  <p className="mt-1.5 font-body text-sm font-light leading-[1.8] text-cream/85">
                    Bahçelievler Mah. Bağlar Cd. No: 107, Buyapı Centrum İş
                    Merkezi, Kat 2, İç Kapı 210 — 54050 Serdivan / Sakarya
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MessageCircle
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                    WhatsApp / Telefon
                  </h3>
                  <a
                    href="tel:+905527980454"
                    aria-label="0552 798 04 54 numarasını ara"
                    className="mt-1.5 inline-block font-body text-sm font-light text-cream/85 transition-colors duration-500 hover:text-gold"
                  >
                    0552 798 04 54
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-platinum-deep"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                    İkinci Hat
                  </h3>
                  <a
                    href="tel:+905456223618"
                    aria-label="0545 622 36 18 numarasını ara"
                    className="mt-1.5 inline-block font-body text-sm font-light text-cream/85 transition-colors duration-500 hover:text-gold"
                  >
                    0545 622 36 18
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                    Çalışma Saatleri
                  </h3>
                  {/* OWNER NOTE: Kapanış saati (22:00) teyitlidir; günlük AÇILIŞ
                      saati teyitli DEĞİLDİR — lütfen açılış saatini belirleyip
                      buraya ve layout.tsx içindeki JSON-LD "openingHours"
                      alanına ekleyin. */}
                  <p className="mt-1.5 font-body text-sm font-light text-cream/85">
                    Her gün 22:00&apos;a kadar açık
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Instagram
                  className="mt-1 h-5 w-5 shrink-0 text-platinum-deep"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
                    Instagram
                  </h3>
                  <a
                    href="https://www.instagram.com/glowauralifecenter"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Glowaura Life Center Instagram sayfası"
                    className="mt-1.5 inline-block font-body text-sm font-light text-cream/85 transition-colors duration-500 hover:text-gold"
                  >
                    @glowauralifecenter
                  </a>
                </div>
              </li>
            </ul>

            {/* Primary action — WhatsApp handoff (no booking backend) */}
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp üzerinden randevu al"
                className="sheen rounded-md bg-gold px-8 py-4 text-center font-body text-sm font-medium text-ink"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
              >
                WhatsApp&apos;tan Randevu Al
              </motion.a>
              <motion.a
                href="tel:+905527980454"
                aria-label="Hemen ara: 0552 798 04 54"
                className="rounded-md border border-platinum/40 px-8 py-4 text-center font-body text-sm font-light text-platinum transition-colors duration-500 hover:border-platinum"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
              >
                Hemen Ara
              </motion.a>
            </div>
          </motion.div>

          {/* Right — map */}
          <motion.div variants={revealChild} className="flex flex-col">
            <div className="overflow-hidden rounded-md border border-hairline">
              <iframe
                src={MAP_EMBED_URL}
                title="Glowaura Life Center konumu — Buyapı Centrum, Serdivan / Sakarya"
                className="h-[320px] w-full md:h-[420px]"
                style={{ border: 0, filter: "grayscale(1) invert(0.92)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="mt-4 font-body text-xs font-light leading-[1.8] text-muted">
              Buyapı Centrum İş Merkezi, 2. kat, iç kapı 210. Merkezimiz iş
              merkezinin içindedir; giriş katından asansör veya merdivenle
              ikinci kata çıkabilirsiniz.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
