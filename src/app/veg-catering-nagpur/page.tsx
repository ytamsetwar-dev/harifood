import type { Metadata } from "next";
import { SeoLandingShell } from "@/components/SeoLandingShell";

export const metadata: Metadata = {
  title: {
    absolute:
      "Best Catering Services in Nagpur | Hari Om Caterers (Hari Food Hospitality)",
  },
  description:
    "Book Nagpur's premier 100% Pure Veg Wedding, Reception, Birthday & Event Catering via Hari Om Caterers (Hari Food Hospitality) - Nagpur. Basic (₹1.5L), Standard (₹2.3L) & Platinum (₹2.75L) 500-plate packages with +10% complimentary food buffer.",
  keywords: [
    "Best Catering Services in Nagpur",
    "Pure Veg Catering Nagpur",
    "Hari Om Caterers Nagpur",
    "Hari Om Caterers (Hari Food Hospitality) - Nagpur",
    "Wedding Caterers Dighori Nagpur",
    "Best Vegetarian Caterers in Nagpur",
    "500 Plate Catering Package Nagpur",
  ],
  alternates: { canonical: "/veg-catering-nagpur" },
};

export default function VegCateringNagpurPage() {
  return (
    <SeoLandingShell
      eyebrow="Hari Om Caterers (Hari Food Hospitality) - Nagpur • Weddings & Events"
      headline="Best Pure-Veg Catering in"
      highlightText="Nagpur"
      subheadline="Book Hari Om Caterers (Hari Food Hospitality) — Nagpur's #1 Pure Veg Catering for Weddings (500–1,500+ Plates), Short Party Combos (15–100 Pax from ₹10,000), Event Snacks (₹200–₹250/pax), Box-Packed Executive Veg Trays & Live Chaat/Dosa counters."
      heroImage="/images/grand-catering.jpg"
      primaryCtaLabel="Customize Dishes & Download PDF Quote"
      primaryCtaHref="/#catering-calculator"
      secondaryWhatsAppText="Namaste Hari Om Caterers (Hari Food Hospitality) - Nagpur! 🎉 I want to check event date availability & customize a Pure Veg Catering menu in Nagpur."
      secondaryEstimatedValue={230000}
      secondaryLeadType="catering"
      sourceSlug="seo_veg_catering_nagpur"
      localAreas={[
        "Dighori Lawns",
        "Sarvashree Nagar",
        "Hudkeshwar Road",
        "Umred Road",
        "Besa & Beltarodi",
        "Manewada",
        "Wardha Road",
        "All Nagpur Venues",
      ]}
      cards={[
        {
          badge: "Classic Tier",
          title: "Basic Package (500 / 700 / 1000)",
          priceText: "₹1,50,000",
          unitText: "for 500 plates",
          description:
            "Complete pure-veg feast with Soup, Crispy Veg, Pani Puri/Dahi Bhalla, Chinese, 2 Gravies, Dal, Rice, Roti & Sweets.",
          bullets: [
            "500 Plates: ₹1,50,000 | 700: ₹1,75,000",
            "1000 Plates: ₹2,10,000",
            "+10% Extra Food Buffer on 500/1000 Plates",
            "Green Salad, Aachar, Papad & 20L Water",
          ],
          estimatedValue: 150000,
          leadType: "catering",
          whatsappMessage:
            "Namaste Hari Om Caterers (Hari Food Hospitality)! 🙏 I want to customize the *Basic Package (500+ Plates)* for my event in Nagpur.",
        },
        {
          badge: "Most Booked",
          title: "Standard Package (Live Counters)",
          priceText: "₹2,30,000",
          unitText: "for 500 plates",
          description:
            "Grand celebration menu featuring Mango Shake/Aam Panna, 5 Starters, Live Dosa/Chilla, Naan/Rumali & Kesar Rasmalai.",
          bullets: [
            "500 Plates: ₹2,30,000 | 700: ₹2,65,000",
            "1000 Plates: ₹3,00,000",
            "Live South Indian & 7-Item Chaat Counter",
            "Rabdi Jalebi, Malpua & 3-Flavor Ice Cream",
          ],
          estimatedValue: 230000,
          leadType: "catering",
          whatsappMessage:
            "Namaste Hari Om Caterers (Hari Food Hospitality)! 🙏 I want to book / customize the *Standard Package* for my event in Nagpur.",
        },
        {
          badge: "Royal Prestige",
          title: "Platinum Package (Ultra-Luxury)",
          priceText: "₹2,75,000",
          unitText: "for 500 plates",
          description:
            "Signature VIP spread with Tandoori Platter, Italian Pasta, Live Gravy, Makke ki Roti Sarson ka Saag, 5-Salad Bar & Sizzler Mithai.",
          bullets: [
            "500 Plates: ₹2,75,000 | 700: ₹3,25,000",
            "1000 Plates: ₹4,20,000",
            "15 Multi-Cuisine Categories Included",
            "200ml Water Bottles, Live Coffee & Kulfi",
          ],
          estimatedValue: 275000,
          leadType: "catering",
          whatsappMessage:
            "Namaste Hari Om Caterers (Hari Food Hospitality)! 🙏 I want to customize the *Platinum Royal Package* for my celebration in Nagpur.",
        },
      ]}
      faqs={[
        {
          q: "Can we customize dishes and download a formal PDF quotation?",
          a: "Yes! Use our interactive 'Build Your Catering Menu' tool on the homepage to check/uncheck dishes across every category and download a branded Hari Food Hospitality PDF quotation immediately.",
        },
        {
          q: "What are the booking terms and complimentary buffer rules?",
          a: "50% advance is required to lock the event date, with balance due prior to event start. Orders of 500 or 1000 plates receive a 10% complimentary extra food buffer.",
        },
        {
          q: "What are Short Party Menus & Snacks Catering rates in Nagpur?",
          a: "Short Menu combos (10 curated options) are ₹10,000 for 15–25 guests, ₹18,000 for 26–50 guests, ₹23,000 for 51–70 guests, and ₹28,000 for 71–100 guests. Snacks catering is ₹250/person (25–50 pax) and ₹200/person (50–200 pax) with complimentary mineral water bottles.",
        },
        {
          q: "Do you offer Box-Packed Executive Trays & ₹399 Tasting Box?",
          a: "Yes! We supply 9 individual sealed Box Trays (₹120 Executive to ₹360 Special Veg, Vardhadi, Diet & Upavas Trays), plus a ₹399 Home Tasting Box that is 100% adjusted against final event bookings.",
        },
      ]}
    />
  );
}
