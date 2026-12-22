import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import GoogleAds from "@/components/GoogleAds";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AcrilUdi – Comunicação Visual em Uberlândia",
  description:
    "Especialistas em comunicação visual desde 2007. Placas, adesivos, impressão digital, acrílicos, fachadas e muito mais em Uberlândia-MG.",
  keywords:
    "comunicação visual uberlândia, placas uberlândia, adesivos uberlândia, impressão digital, acrílicos, troféus, fachadas letras caixas",
  openGraph: {
    title: "AcrilUdi – Comunicação Visual em Uberlândia",
    description: "Especialistas em comunicação visual desde 2007 em Uberlândia-MG.",
    url: "https://acriludi.com.br",
    siteName: "AcrilUdi",
    locale: "pt_BR",
    type: "website",
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://acriludi.com.br",
  "name": "AcrilUdi – Serviços e Comunicação Visual",
  "description": "Especialistas em comunicação visual desde 2007. Placas, adesivos, impressão digital, acrílicos, troféus, fachadas e letras caixas em Uberlândia-MG.",
  "url": "https://acriludi.com.br",
  "telephone": "+55-34-99765-0505",
  "email": "acriludi@acriludi.com.br",
  "foundingDate": "2007",
  "image": "https://acriludi.com.br/logo-acriludi.svg",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Dom Pedro II, 705 – Alto Umuarama",
    "addressLocality": "Uberlândia",
    "addressRegion": "MG",
    "postalCode": "38405-280",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -18.887955,
    "longitude": -48.242565
  },
  "areaServed": [
    { "@type": "City", "name": "Uberlândia" },
    { "@type": "City", "name": "Uberaba" },
    { "@type": "City", "name": "Araguari" },
    { "@type": "City", "name": "Patos de Minas" },
    { "@type": "City", "name": "Ituiutaba" },
    { "@type": "City", "name": "Monte Alegre de Minas" },
    { "@type": "City", "name": "Tupaciguara" },
    { "@type": "City", "name": "Centralina" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Serviços de Comunicação Visual",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Placas e Sinalização" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Impressão Digital" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Acrílicos e Troféus" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Fachadas e Letras Caixas" } }
    ]
  },
  "sameAs": [
    "https://www.instagram.com/acriludi/"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="antialiased min-h-screen" style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}>
        {children}
        <GoogleAds />
      </body>
    </html>
  );
}
