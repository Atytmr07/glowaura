"use client";

import { Instagram } from "lucide-react";
import { LotusStatic } from "./Lotus";

const LINKS = [
  { href: "#uygulamalar", label: "Uygulamalar" },
  { href: "#ekibimiz", label: "Ekibimiz" },
  { href: "#galeri", label: "Galeri" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#hakkimizda", label: "Merkezimiz" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-ink px-5 pb-10 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto max-w-6xl">
        {/* Oversized wordmark lockup */}
        <div className="flex flex-col items-center text-center">
          <LotusStatic gradientId="footer-lotus" className="h-10 w-20" />
          <p className="text-bi-metal mt-6 font-display text-5xl italic font-normal md:text-7xl">
            Glowaura
          </p>
          <p className="mt-3 font-body text-[10px] font-medium uppercase tracking-wordmark text-muted">
            Life Center
          </p>
        </div>

        {/* Columns */}
        <div className="mt-16 grid gap-12 text-center md:grid-cols-3 md:gap-8 md:text-left">
          <nav aria-label="Alt menü">
            <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
              Menü
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={`${link.label} bölümüne git`}
                    className="font-body text-sm font-light text-cream/70 transition-colors duration-500 hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
              İletişim
            </h3>
            <address className="mt-5 flex flex-col gap-3 font-body text-sm font-light not-italic leading-[1.8] text-cream/70">
              <p>
                Bahçelievler Mah. Bağlar Cd. No: 107, Buyapı Centrum İş
                Merkezi, Kat 2, İç Kapı 210 — 54050 Serdivan / Sakarya
              </p>
              <p>
                <a
                  href="tel:+905527980454"
                  aria-label="0552 798 04 54 numarasını ara"
                  className="transition-colors duration-500 hover:text-gold"
                >
                  0552 798 04 54
                </a>
                {" · "}
                <a
                  href="tel:+905456223618"
                  aria-label="0545 622 36 18 numarasını ara"
                  className="transition-colors duration-500 hover:text-gold"
                >
                  0545 622 36 18
                </a>
              </p>
              <p>Her gün 22:00&apos;a kadar açık</p>
            </address>
          </div>

          <div>
            <h3 className="font-body text-[11px] font-medium uppercase tracking-eyebrow text-muted">
              Sosyal
            </h3>
            <a
              href="https://www.instagram.com/glowauralifecenter"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Glowaura Life Center Instagram sayfası"
              className="mt-5 inline-flex items-center gap-2.5 font-body text-sm font-light text-cream/70 transition-colors duration-500 hover:text-gold"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              @glowauralifecenter
            </a>
          </div>
        </div>

        {/*
          COMPLIANCE NOTE FOR OWNER:
          Bu yasal uyarı metnini yayına almadan önce güncel Sağlık Bakanlığı /
          reklam kurulu gerekliliklerine göre teyit ettiriniz.
        */}
        <p className="mx-auto mt-16 max-w-2xl text-center font-body text-xs font-light leading-[1.8] text-muted/80">
          Uygulamalarımız kişiye özel planlanır; sonuçlar kişiden kişiye
          değişiklik gösterebilir. Sağlık durumunuza dair endişeleriniz varsa
          uygulama öncesinde hekiminize danışmanız önerilir.
        </p>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-8 font-body text-xs font-light text-muted md:flex-row">
          <p>© 2026 Glowaura Life Center · Serdivan, Sakarya</p>
          <p>
            Randevu:{" "}
            <a
              href="tel:+905527980454"
              aria-label="Randevu için 0552 798 04 54 numarasını ara"
              className="transition-colors duration-500 hover:text-gold"
            >
              0552 798 04 54
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
