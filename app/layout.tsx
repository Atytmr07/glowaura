import type { Metadata } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-figtree",
  display: "swap",
});

const SITE_URL = "https://glowauralifecenter.com"; // OWNER NOTE: gerçek alan adınızla değiştirin
const TITLE =
  "Glowaura Life Center | Serdivan Sakarya Güzellik & Bakım Merkezi";
const DESCRIPTION =
  "Serdivan'da güzellik ve bakım merkezi. Umex lazer epilasyon, hydrafacial, microblading, kalıcı makyaj, kirpik lifting ve bölgesel incelme uygulamaları. Randevu: 0552 798 04 54.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Glowaura Life Center",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

/*
  JSON-LD — BeautySalon structured data.
  OWNER NOTE: "openingHours" içindeki 10:00 AÇILIŞ saati TEYİTLİ DEĞİLDİR
  (yalnızca 22:00 kapanış saati teyitlidir) — lütfen gerçek açılış saatinizle
  güncelleyin.
*/
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Glowaura Life Center",
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: "+905527980454",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Bahçelievler Mah. Bağlar Cd. No: 107, Buyapı Centrum İş Merkezi, Kat 2, İç Kapı 210",
    addressLocality: "Serdivan",
    addressRegion: "Sakarya",
    postalCode: "54050",
    addressCountry: "TR",
  },
  sameAs: ["https://www.instagram.com/glowauralifecenter"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "22",
  },
  openingHours: "Mo-Su 10:00-22:00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${figtree.variable}`}>
      <body className="bg-ink font-body text-cream">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {/* Extremely subtle fixed grain over the whole canvas (~3%) */}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
