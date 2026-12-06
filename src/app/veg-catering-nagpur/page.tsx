import type { Metadata } from "next";
import { SeoLandingShell } from "@/components/SeoLandingShell";

export const metadata: Metadata = {
  title: "Pure Veg Catering in Nagpur — Hari Food Caterers (25–1500+ Plates)",
  description:
    "Book Nagpur's premier 100% Pure Veg Wedding, Reception, Birthday & Event Catering via Hari Food Caterers (Hari Food Hospitality). Basic (₹1.5L), Standard (₹2.3L) & Platinum (₹2.75L) 500-plate packages with +10% complimentary food buffer.",
  keywords: [
    "Pure Veg Catering Nagpur",
    "Hari Food Caterers Nagpur",
    "Wedding Caterers Dighori Nagpur",
    "Best Vegetarian Caterers in Nagpur",
    "500 Plate Catering Package Nagpur",
  ],
  alternates: { canonical: "/veg-catering-nagpur" },
};

export default function VegCateringNagpurPage() {
  return (
    <SeoLandingShell
      eyebrow="Hari Food Caterers • Weddings, Birthdays & Grand Events"
      headline="Royal Pure-Veg Catering in"
      highlightText="Nagpur"
      subheadline="From 25-plate intimate house parties to 1,500-plate grand wedding receptions — Hari Food Caterers delivers multi-cuisine pure vegetarian spreads, live chaat & dosa stalls, and 10% complimentary extra food buffer on 500 & 1,000 plate bookings."
      heroImage="/images/grand-catering.jpg"
      primaryCtaLabel="Customize Dishes & Download PDF Quote"
      primaryCtaHref="/#catering-calculator"
      secondaryWhatsAppText="Namaste Hari Food Caterers (Hari Food Hospitality)! 🎉 I want to check event date availability & customize a Pure Veg Catering menu in Nagpur."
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
            "Namaste Hari Food Caterers! 🙏 I want to customize the *Basic Package (500+ Plates)* for my event in Nagpur.",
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
            "Namaste Hari Food Caterers! 🙏 I want to book / customize the *Standard Package* for my event in Nagpur.",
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
            "Namaste Hari Food Caterers! 🙏 I want to customize the *Platinum Royal Package* for my celebration in Nagpur.",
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
          q: "Do you also cater small house parties and birthdays under 100 plates?",
          a: "Yes! Our Small Event packages start from just 25 plates via Hari Food Caterers.",
        },
      ]}
    />
  );
}
