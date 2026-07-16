import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/utils/metadata";
import WhatsAppFloating from "@/components/ui/WhatsAppFloating";

const interSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppinsFont = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.url || "https://lafinca.example.com"),
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url || "https://lafinca.example.com",
    siteName: "La Finca - Choclos y Asados",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "La Finca Food",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema markup for Local Restaurant SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "La Finca - Choclos y Asados",
    "image": "https://lafinca.example.com/icon.png",
    "@id": "https://lafinca.example.com",
    "url": "https://lafinca.example.com",
    "telephone": siteMetadata.telephone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteMetadata.address || "Calle Principal",
      "addressLocality": siteMetadata.city || "Ciudad",
      "addressRegion": "Valle",
      "addressCountry": "CO"
    },
    "servesCuisine": ["Asados", "Comida Tradicional", "Choclos"],
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "12:00",
        "closes": "22:00"
      }
    ]
  };

  return (
    <html lang="es" className={`${interSans.variable} ${playfairDisplay.variable} ${poppinsFont.variable} overflow-x-hidden`}>
      <body className="min-h-screen bg-[#2a1610] text-[#f8f5f2] selection:bg-orange-500 selection:text-white flex flex-col font-sans">
        {children}
        <WhatsAppFloating />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
