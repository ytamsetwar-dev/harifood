import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";

export const viewport: Viewport = {
  themeColor: "#160806",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://harifoodhospitality.com"),
  title: {
    default:
      "Hari Food Hospitality | Best Pure Veg Tiffin & Catering in Dighori, Nagpur",
    template: "%s | Hari Food Hospitality Nagpur",
  },
  description:
    "Hari Food Hospitality (Hariom Catering — Daily Mega Kitchen & Hari Food Caterers) at Sarvashree Nagar, Dighori, Nagpur. FSSAI 21526055000258 certified 100% Pure Veg Daily Tiffins from ₹80, PG Monthly Plans, Fresh Fast Food & Wedding Catering (25–1500+ Plates).",
  keywords: [
    "Hari Food Hospitality",
    "harifoodhospitality.com",
    "Hari Food Caterers Nagpur",
    "Hari Om Catering Nagpur",
    "Daily Mega Kitchen Dighori",
    "Best Tiffin Service in Dighori Nagpur",
    "PG Hostel Mess Sarvashree Nagar Nagpur",
    "Pure Veg Catering Nagpur",
    "Corporate Bulk Tiffin Nagpur",
    "Nikhil Yerguntwar Catering",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Hari Food Hospitality",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://harifoodhospitality.com",
    siteName: "Hari Food Hospitality",
    title:
      "Hari Food Hospitality — Daily Mega Kitchen & Hari Food Caterers, Nagpur",
    description:
      "100% Pure Veg FSSAI Certified Kitchen in Sarvashree Nagar / Dighori, Nagpur. ₹80 Daily Thali, ₹99 PG Trial Meal, Fresh Dosas & Indo-Chinese, and 25–1500+ Plate Catering.",
    images: [
      {
        url: "/images/hero-banner-4k.jpg",
        width: 1200,
        height: 630,
        alt: "Hari Food Hospitality Pure Veg Royal Feast & Daily Mega Kitchen Nagpur",
      },
      {
        url: "/images/hari-logo.png",
        width: 512,
        height: 512,
        alt: "Hari Food Hospitality Official Circular Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hari Food Hospitality | Pure Veg Daily Mega Kitchen & Catering Nagpur",
    description:
      "₹80 Daily Tiffin, ₹99 PG Trial Meal, and 25–1500+ Plate Pure Veg Catering in Dighori / Sarvashree Nagar, Nagpur. Order directly on WhatsApp +91 9145097535.",
    images: ["/images/hero-banner-4k.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const JSON_LD_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["FoodEstablishment", "CateringService", "LocalBusiness"],
      "@id": "https://harifoodhospitality.com/#organization",
      name: "Hari Food Hospitality",
      alternateName: [
        "Hari Om Catering",
        "Hari Food Caterers",
        "Daily Mega Kitchen",
        "Hariom Caterers Nagpur",
      ],
      url: "https://harifoodhospitality.com",
      logo: "https://harifoodhospitality.com/images/hari-logo.png",
      image: [
        "https://harifoodhospitality.com/images/hero-banner-4k.jpg",
        "https://harifoodhospitality.com/images/hero-thali.jpg",
        "https://harifoodhospitality.com/images/kitchen-wall.jpg",
      ],
      description:
        "100% Pure Vegetarian FSSAI Certified Daily Mega Kitchen & Grand Catering Service in Sarvashree Nagar / Dighori, Nagpur. Offering daily tiffin boxes, PG hostel meal plans, fresh South Indian & Indo-Chinese dishes, corporate boxes, and 25 to 1500+ plate event catering.",
      telephone: "+919145097535",
      priceRange: "₹₹",
      servesCuisine: [
        "Pure Vegetarian Indian",
        "North Indian",
        "South Indian",
        "Indo-Chinese",
        "Maharashtrian",
      ],
      founder: {
        "@type": "Person",
        name: "Nikhil Yerguntwar",
        jobTitle: "Managing Director",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Hariom Caterers",
        addressLocality: "Nagpur",
        addressRegion: "Maharashtra",
        postalCode: "440034",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 21.1161,
        longitude: 79.1336,
      },
      areaServed: [
        "Sarvashree Nagar",
        "Dighori",
        "Dighori Naka",
        "Hudkeshwar Road",
        "Umred Road",
        "Narsala",
        "Besa",
        "Manewada",
        "Sakardara",
        "Nagpur",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "07:30",
          closes: "22:30",
        },
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        bestRating: "5",
        worstRating: "1",
        reviewCount: "420",
      },
      sameAs: ["https://instagram.com/hari_omcaterers"],
      identifier: {
        "@type": "PropertyValue",
        name: "FSSAI License Number",
        value: "21526055000258",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link rel="preload" as="image" href="/images/hari-logo.png" />
        <link rel="preload" as="image" href="/images/hero-banner-4k.jpg" />
        <link rel="preload" as="image" href="/images/hero-thali.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
        />
      </head>
      <body className="bg-obsidian text-ivory antialiased selection:bg-gold/30 selection:text-ivory">
        <StoreProvider>
          <SmoothScrollProvider>
            {children}
            <PwaInstallPrompt />
          </SmoothScrollProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
