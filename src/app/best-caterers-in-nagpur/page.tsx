import type { Metadata } from "next";
import { SeoLandingShell } from "@/components/SeoLandingShell";

export const metadata: Metadata = {
  title: {
    absolute: "Best Caterers in Nagpur — Hari Om Caterers (Hari Food Hospitality)",
  },
  description:
    "Looking for the best caterers in Nagpur? Hari Om Caterers (Hari Food Hospitality) delivers 100% Pure-Veg Wedding Banquets (500–1,500+ Plates), Short Party Combos (₹10,000–₹28,000), Snacks Catering (₹200–₹250/pax) & Box-Packed Veg Trays across Nagpur.",
  keywords: [
    "Best Caterers in Nagpur",
    "Best Cateres in Nagpur",
    "Hari Om Caterers Nagpur",
    "Hari Om Caterers (Hari Food Hospitality) - Nagpur",
    "Hari Food Catering Nagpur",
    "Top Pure Veg Caterers Nagpur",
    "Best Wedding Caterers in Nagpur",
    "Pure Veg Event Catering Nagpur",
  ],
  alternates: { canonical: "/best-caterers-in-nagpur" },
};

export default function BestCaterersInNagpurPage() {
  return (
    <SeoLandingShell
      eyebrow="Hari Om Caterers (Hari Food Hospitality) • Best Caterers in Nagpur"
      headline="Best Pure-Veg Caterers in"
      highlightText="Nagpur"
      subheadline="Hari Om Caterers (Hari Food Hospitality) is trusted across Nagpur for 100% pure-vegetarian Wedding Banquets (500–1,500+ Plates), Short Party Combos (₹10k–₹28k), Event Snacks (₹200–₹250/pax), Box Trays & Live Chaat/Dosa counters."
      heroImage="/images/grand-catering.jpg"
      primaryCtaLabel="Customize Menu & Instant Quote"
      primaryCtaHref="/#catering-calculator"
      secondaryWhatsAppText="Namaste Hari Om Caterers (Hari Food Hospitality) - Nagpur! 🙏 I searched for Best Caterers in Nagpur and want custom event rates & date availability."
      secondaryEstimatedValue={230000}
      secondaryLeadType="catering"
      sourceSlug="seo_best_caterers_in_nagpur"
      localAreas={[
        "Sarvashree Nagar",
        "Dighori Lawns",
        "Hudkeshwar Road",
        "Manewada",
        "Besa & Beltarodi",
        "Wardha Road",
        "Pratap Nagar",
        "Dharampeth",
        "Civil Lines",
        "Nandanvan",
        "Umred Road",
        "All Nagpur Venues",
      ]}
      cards={[
        {
          badge: "Weddings & Receptions",
          title: "Grand Banquet Packages (500–1,500+ Plates)",
          priceText: "₹1,50,000",
          unitText: "onwards for 500 plates",
          description:
            "Basic (₹1.5L), Standard (₹2.3L) & Platinum (₹2.75L) pure-veg spreads with Live Counters and +10% complimentary food buffer.",
          bullets: [
            "Dedicated Satvik & Pure-Veg Kitchen",
            "Live Dosa, Chaat, Welcome Bar & 5-Salad Stalls",
            "+10% Extra Buffer Plates Free on 500/1000 Pax",
            "Formal PDF Proposal + On-Site Uniformed Team",
          ],
          estimatedValue: 230000,
          leadType: "catering",
          whatsappMessage:
            "Namaste Hari Om Caterers (Hari Food Hospitality)! 🙏 I want a Grand Wedding Banquet quote in Nagpur.",
        },
        {
          badge: "Fixed Party Combos",
          title: "Short Menu Party Packages (15–100 Guests)",
          priceText: "₹10,000",
          unitText: "to ₹28,000 all-inclusive",
          description:
            "Choose any 1 of 10 complete pure-veg party combos — Chole Bhature, Pav Bhaji, Masala Dosa, Indo-Chinese, Baingan Bharta Bhakri or Upavas.",
          bullets: [
            "15–25 Pax: ₹10,000 | 26–50 Pax: ₹18,000",
            "51–70 Pax: ₹23,000 | 71–100 Pax: ₹28,000",
            "Ideal for Birthdays, Engagements & Home Pujas",
            "Pure Sunflower Oil & Zero Reused Oil Guarantee",
          ],
          estimatedValue: 18000,
          leadType: "catering",
          whatsappMessage:
            "Namaste Hari Om Caterers (Hari Food Hospitality)! 🙏 I want to book a Short Menu Party Combo in Nagpur.",
        },
        {
          badge: "Hi-Tea & Corporate",
          title: "Event Snacks & Executive Box Trays",
          priceText: "₹200",
          unitText: "/pax (50–200) • ₹250 (25–50)",
          description:
            "Fresh live Breakfast/Hi-Tea combos with complimentary mineral water bottles, plus 9 hygienic Box-Packed Veg Trays from ₹120–₹360.",
          bullets: [
            "5 Popular Snacks Menus (Idli/Wada, Poha, Aloo Paratha, Upavas)",
            "Complimentary Mineral Water Bottles Included",
            "Special Veg, Vardhadi, Diet & Upavas Box Trays",
            "₹399 Home Tasting Box (100% Adjusted in Final Bill)",
          ],
          estimatedValue: 12000,
          leadType: "bulk_box",
          whatsappMessage:
            "Namaste Hari Om Caterers (Hari Food Hospitality)! 🙏 I need Snacks / Executive Box Veg Tray quotes in Nagpur.",
        },
      ]}
      faqs={[
        {
          q: "Why choose Hari Om Caterers (Hari Food Hospitality) among caterers in Nagpur?",
          a: "Operating from Sarvashree Nagar (Near Ganpati Mandir, Dighori), Hari Om Caterers is 100% Pure-Veg, FSSAI licensed (21526055000258), uses zero palm or reused oil, and guarantees transparent per-slab rates from 15 to 1,500+ guests.",
        },
        {
          q: "Which areas and wedding lawns in Nagpur do you cover?",
          a: "We serve Sarvashree Nagar, Dighori, Hudkeshwar, Umred Road, Manewada, Besa, Beltarodi, Wardha Road, Pratap Nagar, Dharampeth, Civil Lines, Nandanvan, and celebration halls across Nagpur.",
        },
        {
          q: "How can I book Hari Om Caterers or taste food before my event?",
          a: "You can customize your menu on our Quote Studio, book a ₹399 Home Tasting Box (adjusted in your final bill), or chat directly with our Catering Assistant on WhatsApp (+91 9145097535).",
        },
      ]}
    />
  );
}
