import type { Metadata, Viewport } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://holistichorizonbali.com"),
  title: "Holistic Horizon Bali | Boutique Wellness Retreat",
  description: "A boutique wellness retreat in Bali with tailored retreats, thoughtful accommodation, wellness facilities, plant-forward dining and curated island experiences.",
  openGraph: {
    title: "Holistic Horizon Bali",
    description: "Wellness for body, mind and soul among Bali's rice fields.",
    images: [{ url: "/images/hero-pavilion-1600.webp", width: 1600, height: 1067, alt: "Holistic Horizon Bali open-air pavilion" }],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#332F2B",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Resort",
  name: "Holistic Horizon Bali",
  description: "Boutique wellness retreat centre in Kerobokan, Bali.",
  telephone: "+6281139414633",
  email: "info@holistichorizonbali.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Bucu No.33, Kerobokan, Kuta Utara",
    addressLocality: "Badung",
    addressRegion: "Bali",
    postalCode: "80361",
    addressCountry: "ID",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={playfair.variable}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
