import type { Metadata } from "next";
import { SeoLandingShell } from "@/components/SeoLandingShell";

export const metadata: Metadata = {
  title: "Corporate & Bulk Tiffin Boxes in Nagpur (25–50+ Pax) | Hari Food Hospitality",
  description:
    "Order hygienic bulk tiffin parcels (25–50+ people), Government Office & Corporate Meeting Food, Custom Snacks Boxes & Festive Dry Fruit Hampers in Nagpur from Hari Food Hospitality.",
  keywords: [
    "Corporate Bulk Tiffin Nagpur",
    "Office Meeting Lunch Boxes Nagpur",
    "Government Office Catering Nagpur",
    "25 People Tiffin Parcel Dighori",
    "Custom Snacks Box Nagpur",
  ],
  alternates: { canonical: "/corporate-bulk-tiffin-nagpur" },
};

export default function CorporateBulkTiffinPage() {
  return (
    <SeoLandingShell
      eyebrow="Institutions, Govt Offices & Corporates • Nagpur"
      headline="Corporate & Bulk Tiffin"
      highlightText="Boxes in Nagpur"
      subheadline="Punctual, spill-proof pure vegetarian meal boxes and executive trays for 25 to 500+ guests. Trusted by offices, coaching centers, hospitals, and government departments across Nagpur."
      heroImage="/images/hero-banner-4k.jpg"
      primaryCtaLabel="View Full Bulk & Box Options"
      primaryCtaHref="/tiffin#tiffin"
      secondaryWhatsAppText="Namaste Hari Food Hospitality! 🙏 We need an official Corporate / Bulk Tiffin quote in Nagpur (25+ Pax)."
      secondaryEstimatedValue={3750}
      secondaryLeadType="bulk_box"
      sourceSlug="seo_corporate_bulk_tiffin"
      localAreas={[
        "Dighori & Sarvashree Nagar",
        "Hudkeshwar Road",
        "Umred Road",
        "Sitabuldi & Civil Lines",
        "Manewada & Besa",
        "MIHAN & Wardha Road",
        "All Nagpur Offices",
      ]}
      cards={[
        {
          badge: "Hostels • Workshops",
          title: "25 to 50 People Tiffin Parcel",
          priceText: "₹2,500",
          unitText: "starting batch (25+ boxes)",
          description:
            "Individually sealed, piping-hot compartment meal boxes ideal for workshops, poojas & team lunches.",
          bullets: [
            "Spill-proof compartment packaging",
            "Custom Sabzi, Dal, Rice & Fulka choice",
            "On-time Nagpur delivery van",
          ],
          estimatedValue: 2500,
          leadType: "bulk_box",
          whatsappMessage:
            "Namaste Hari Food Hospitality! 🙏 Please share an instant quote for *25 to 50 People Tiffin Parcel* in Nagpur.",
        },
        {
          badge: "25+ Pax Executive",
          title: "Govt Office & Corporate Food",
          priceText: "₹3,750",
          unitText: "starting institutional order",
          description:
            "Executive-grade vegetarian lunch trays & conference thalis built for official reviews & board meetings.",
          bullets: [
            "Official billing & quotation ready",
            "Uniform executive tray presentation",
            "Dedicated serving staff option available",
          ],
          estimatedValue: 3750,
          leadType: "bulk_box",
          whatsappMessage:
            "Namaste Hari Food Hospitality! 🙏 We require *Government Office / Corporate Meeting Food* for 25+ people in Nagpur.",
        },
        {
          badge: "Seminars • Gifting",
          title: "Custom Snacks & Dry Fruit Boxes",
          priceText: "₹2,000",
          unitText: "starting bulk hamper",
          description:
            "Samosa/Dhokla + Gulab Jamun + Wafers + Juice boxes for seminars, or royal dry fruit boxes for festive gifting.",
          bullets: [
            "Choice of Samosa or Khaman Dhokla",
            "Sealed Tetra Juice + Tissue + Sweet",
            "Festive Dry Fruits Box for VIPs",
          ],
          estimatedValue: 2000,
          leadType: "bulk_box",
          whatsappMessage:
            "Namaste Hari Food Hospitality! 🙏 Please share per-box pricing for *Custom Snacks Boxes / Festive Dry Fruits Boxes*.",
        },
      ]}
      faqs={[
        {
          q: "How early should we book 25 to 50+ corporate tiffin parcels?",
          a: "Same-day morning bookings are possible before 10:30 AM for 25–50 boxes; 24 hours advance notice is recommended for 100+ boxes or custom conference trays.",
        },
        {
          q: "Do you provide official bills and GST/FSSAI documentation for office audits?",
          a: "Yes! Our facility is FSSAI registered (21526055000258) and provides complete official quotations and invoices for corporate & government departments.",
        },
        {
          q: "Can we customize snacks boxes with Jain options?",
          a: "Yes, we prepare separate Jain / No-Onion-Garlic boxes (e.g., Dhokla, Sweet, Wafers, Juice) clearly labeled on the lid.",
        },
      ]}
    />
  );
}
