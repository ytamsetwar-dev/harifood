import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";

export const viewport: Viewport = {
  themeColor: "#0C0A09",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.harifoodhospitality.com"),
  applicationName: "Hari Om Caterers | Nagpur",
  title: {
    default: "Hari Om Caterers | Nagpur | Best Caterers in Nagpur",
    template: "%s | Hari Om Caterers | Nagpur",
  },
  description:
    "Hari Om Caterers (Hari Food Hospitality) — Best Caterers in Nagpur for 100% Pure-Veg Weddings (500–1,500+ Plates), Short Party Combos (₹10,000–₹28,000), Event Snacks (₹200–₹250/pax), Box-Packed Veg Trays & Live Counters. FSSAI 21526055000258.",
  keywords: [
    "Hari Om Caterers | Nagpur | Best Caterers in Nagpur",
    "Hari Om Caterers Nagpur",
    "Hari Om Cateres Nagpur",
    "Hariom Caterers Nagpur",
    "Hari Food Catering Nagpur",
    "Hari Food Catering",
    "Hari Food Hospitality Nagpur",
    "Hari Food Caterers Nagpur",
    "Best Caterers in Nagpur",
    "Best Catering Services in Nagpur",
    "Top Pure Veg Caterers in Nagpur",
    "Best Wedding Caterers in Nagpur",
    "Pure Veg Wedding Banquet Catering Nagpur",
    "Party Catering Services Nagpur",
    "Corporate Catering in Nagpur",
    "Snacks Catering 25 to 200 People Nagpur",
    "Box Packed Veg Tray Catering Nagpur",
    "Dighori Sarvashree Nagar Caterers Nagpur",
    "Nikhil Yerguntwar Catering Nagpur",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Hari Om Caterers",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.harifoodhospitality.com",
    siteName: "Hari Om Caterers | Nagpur",
    title: "Hari Om Caterers | Nagpur | Best Caterers in Nagpur",
    description:
      "Hari Om Caterers (Hari Food Hospitality) — Rated Best Pure-Veg Caterers in Nagpur for Weddings (500–1,500+ Plates), Short Party Combos (₹10k–₹28k), Snacks Catering (₹200–₹250/pax) & Box Trays.",
    images: [
      {
        url: "/images/hariom-caterers-logo.png",
        width: 539,
        height: 381,
        alt: "Hari Om Caterers (Hari Food Hospitality) - Nagpur Official Logo",
      },
      {
        url: "/images/grand-catering.jpg",
        width: 1200,
        height: 630,
        alt: "Hari Om Caterers | Best Wedding & Banquet Caterers in Nagpur",
      },
      {
        url: "/images/hero-banner-4k.jpg",
        width: 1200,
        height: 630,
        alt: "Hari Om Caterers Royal Pure-Veg Buffet Setup in Nagpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hari Om Caterers | Nagpur | Best Caterers in Nagpur",
    description:
      "Hari Om Caterers (Hari Food Hospitality) — Best 100% Pure-Veg Caterers in Nagpur for Weddings (500–1,500+ Plates), Short Party Combos (₹10k–₹28k) & Live Snacks (₹200–₹250/pax).",
    images: ["/images/grand-catering.jpg"],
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
      "@type": "WebSite",
      "@id": "https://www.harifoodhospitality.com/#website",
      url: "https://www.harifoodhospitality.com/",
      name: "Hari Om Caterers | Nagpur",
      alternateName: [
        "Hari Om Caterers | Nagpur | Best Caterers in Nagpur",
        "Hari Om Caterers",
        "Hari Om Cateres",
        "Hariom Caterers Nagpur",
        "Hari Food Catering Nagpur",
        "Hari Food Hospitality",
        "Best Caterers in Nagpur",
      ],
      publisher: {
        "@id": "https://www.harifoodhospitality.com/#organization",
      },
    },
    {
      "@type": ["CateringService", "FoodEstablishment", "LocalBusiness"],
      "@id": "https://www.harifoodhospitality.com/#organization",
      name: "Hari Om Caterers | Nagpur | Best Caterers in Nagpur",
      alternateName: [
        "Hari Om Caterers",
        "Hari Om Cateres Nagpur",
        "Hari Om Caterers (Hari Food Hospitality) - Nagpur",
        "Hariom Caterers Nagpur",
        "Hari Food Catering",
        "Hari Food Catering Nagpur",
        "Hari Food Hospitality",
        "Hari Food Caterers Nagpur",
        "Best Caterers in Nagpur",
        "Best Catering Services in Nagpur",
        "Best Pure Veg Caterers in Nagpur",
      ],
      url: "https://www.harifoodhospitality.com",
      logo: "https://www.harifoodhospitality.com/images/hariom-caterers-logo.png",
      image: [
        "https://www.harifoodhospitality.com/images/hariom-caterers-logo.png",
        "https://www.harifoodhospitality.com/images/grand-catering.jpg",
        "https://www.harifoodhospitality.com/images/hero-banner-4k.jpg",
        "https://www.harifoodhospitality.com/images/kitchen-wall.jpg",
      ],
      description:
        "Hari Om Caterers (Hari Food Hospitality) - Nagpur is rated among the best 100% Pure Vegetarian Catering Services in Nagpur. Specializing in 500–1,500+ plate Wedding Banquets, Short Party Menus (15–100 Pax from ₹10,000), Event Snacks (₹200–₹250/person), Box-Packed Corporate Trays, Live Chaat/Dosa Stalls, and FSSAI certified hygienic preparation.",
      telephone: "+919145097535",
      priceRange: "₹₹–₹₹₹",
      servesCuisine: [
        "Pure Vegetarian Indian",
        "Royal Wedding Banquet",
        "North Indian & Rajasthani",
        "Vidarbha & Maharashtrian",
        "South Indian Live Tawa",
        "Indo-Chinese",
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
        "Nagpur",
        "Sarvashree Nagar",
        "Dighori",
        "Dighori Naka",
        "Hudkeshwar Road",
        "Umred Road",
        "Manewada",
        "Besa",
        "Pratap Nagar",
        "Dharampeth",
        "Wardha Road",
        "Civil Lines Nagpur",
        "Sakardara",
        "Narsala",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Nagpur Pure Veg Catering & Event Packages",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Short Party Menu (15–100 Guests)",
            price: "10000",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "Event Snacks Catering (50–200 People)",
            price: "200",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "Event Snacks Catering (25–50 People)",
            price: "250",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "Basic Wedding Catering (500 Plates)",
            price: "150000",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "Standard Royal Catering (500 Plates)",
            price: "230000",
            priceCurrency: "INR",
          },
          {
            "@type": "Offer",
            name: "Platinum Ultra-Luxury Banquet (500 Plates)",
            price: "275000",
            priceCurrency: "INR",
          },
        ],
      },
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
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which are the best caterers in Nagpur for pure-veg weddings and parties?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Hari Om Caterers (Hari Food Hospitality) in Sarvashree Nagar, Nagpur is FSSAI licensed (21526055000258) and top-rated among pure-veg caterers in Nagpur for weddings (500–1,500+ plates), birthdays, corporate events, short party combos (₹10,000–₹28,000), and snacks catering (₹200–₹250/pax).",
          },
        },
        {
          "@type": "Question",
          name: "What are snacks catering & short party catering rates in Nagpur?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Snacks catering is ₹250 per person for 25–50 people and ₹200 per person for 50–200 people (with complimentary mineral water bottles). Fixed Short Menu party combos start at ₹10,000 for 15–25 guests up to ₹28,000 for 71–100 guests.",
          },
        },
      ],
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
        <link
          rel="preload"
          as="image"
          href="/images/hariom-logo-white.png"
        />
        <link rel="preload" as="image" href="/images/grand-catering.jpg" />
        <link rel="preload" as="image" href="/images/hero-banner-4k.jpg" />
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
