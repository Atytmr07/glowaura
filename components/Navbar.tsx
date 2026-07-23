"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LotusStatic, EASE } from "./Lotus";

const LINKS = [
  { href: "#hero", label: "Anasayfa" },
  { href: "#uygulamalar", label: "Uygulamalar" },
  { href: "#ekibimiz", label: "Ekibimiz" },
  { href: "#galeri", label: "Galeri" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#hakkimizda", label: "Merkezimiz" },
  { href: "#iletisim", label: "İletişim" },
];

const WHATSAPP_URL =
  "https://wa.me/905527980454?text=Merhaba%2C%20Glowaura%20Life%20Center'dan%20randevu%20almak%20istiyorum.";

function Wordmark({ gradientId }: { gradientId: string }) {
  return (
    <a
      href="#hero"
      className="flex items-center gap-3"
      aria-label="Glowaura Life Center — anasayfaya dön"
    >
      <LotusStatic gradientId={gradientId} className="h-6 w-12 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-bi-metal font-display text-2xl italic font-normal">
          Glowaura
        </span>
        <span className="mt-1 font-body text-[9px] font-medium uppercase tracking-wordmark text-muted">
          Life Center
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Frosted bar once the page leaves the black hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock while the overlay is open — restored on close/unmount
  useEffect(() => {
    if (open) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close first, then smooth-scroll to the anchor
  const handleLink = useCallback((href: string) => {
    setOpen(false);
    requestAnimationFrame(() => {
      document
        .querySelector(href)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-hairline bg-black/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Ana menü"
        className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 md:px-8"
      >
        <Wordmark gradientId="nav-lotus" />

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLink(link.href);
              }}
              aria-label={`${link.label} bölümüne git`}
              className="font-body text-sm font-light text-cream/80 transition-colors duration-500 hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp üzerinden randevu al"
            className="sheen rounded-md bg-gold px-5 py-2.5 font-body text-sm font-medium text-ink"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            Randevu Al
          </motion.a>
        </div>

        {/* Mobile hamburger — ≥44px tap target */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Menüyü aç"
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-md text-cream lg:hidden"
        >
          <Menu className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </nav>

      {/* Full-screen mobile overlay — animates in/out, fully unmounts when closed */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-[60] bg-black lg:hidden"
            onClick={() => setOpen(false)} /* backdrop click closes */
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menü"
          >
            {/* Large faint outlined lotus watermark behind the links */}
            <LotusStatic
              monochrome="rgba(240,238,233,0.05)"
              className="pointer-events-none absolute left-1/2 top-1/2 w-[130vw] max-w-none -translate-x-1/2 -translate-y-1/2"
            />

            <div
              className="relative flex h-full flex-col items-center justify-between overflow-y-auto px-6 pb-10 pt-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex w-full items-center justify-between">
                <Wordmark gradientId="overlay-lotus" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Menüyü kapat"
                  className="flex h-11 w-11 items-center justify-center rounded-md text-cream"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-col items-center gap-5">
                {LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink(link.href);
                    }}
                    aria-label={`${link.label} bölümüne git`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 + i * 0.07,
                      ease: EASE,
                    }}
                    className="py-1 font-display text-3xl font-light text-cream transition-colors duration-500 hover:text-gold"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
                className="flex w-full flex-col items-center gap-4"
              >
                <div className="flex flex-col items-center gap-1 font-body text-sm font-light text-muted">
                  <span>
                    <a
                      href="tel:+905527980454"
                      aria-label="0552 798 04 54 numarasını ara"
                      className="hover:text-cream"
                    >
                      0552 798 04 54
                    </a>
                    {" / "}
                    <a
                      href="tel:+905456223618"
                      aria-label="0545 622 36 18 numarasını ara"
                      className="hover:text-cream"
                    >
                      0545 622 36 18
                    </a>
                  </span>
                  <span>Her gün 22:00&apos;a kadar açığız</span>
                </div>
                <motion.a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp üzerinden randevu al"
                  className="sheen w-full max-w-xs rounded-md bg-gold px-6 py-4 text-center font-body text-base font-medium text-ink"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                >
                  WhatsApp&apos;tan Randevu
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
