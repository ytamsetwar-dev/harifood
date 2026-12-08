import type { Metadata } from "next";
import { SeoLandingShell } from "@/components/SeoLandingShell";

export const metadata: Metadata = {
  title: "Tiffin Service in Dighori & Sarvashree Nagar, Nagpur (From ₹80)",
  description:
    "Looking for pure veg homestyle tiffin service in Dighori, Sarvashree Nagar, Hudkeshwar Road or Umred Road, Nagpur? Hari Food Hospitality Daily Mega Kitchen delivers ₹80 Standard & ₹120 Deluxe Thali cooked in pure sunflower oil.",
  keywords: [
    "Tiffin Service in Dighori Nagpur",
    "Veg Tiffin Sarvashree Nagar",
    "Homestyle Tiffin Hudkeshwar Road",
    "Hari Food Hospitality Tiffin",
    "Daily Mega Kitchen Nagpur",
  ],
  alternates: { canonical: "/tiffin-service-dighori-nagpur" },
};

export default function TiffinDighoriPage() {
  return (
    <SeoLandingShell
      eyebrow="Dighori & Sarvashree Nagar • Daily Tiffin Mess"
      headline="Pure Veg Tiffin Service in"
      highlightText="Dighori, Nagpur"
      subheadline="Enjoy hot Ghar Ka Khana delivered straight from Plot No. 16, Sarvashree Nagar. Cooked fresh daily in 100% Pure Sunflower Oil and stone-ground MP Sharbati Chakki Atta — trusted by families, working professionals, and students across Dighori."
      heroImage="/images/hero-thali.jpg"
      primaryCtaLabel="Customize Your Thali & Weekly Menu"
      primaryCtaHref="/tiffin#tiffin"
      secondaryWhatsAppText="Namaste Hari Food Hospitality! 🙏 I found your Dighori Tiffin page and want to book today's Pure Veg Tiffin Box."
      secondaryEstimatedValue={80}
      secondaryLeadType="tiffin"
      sourceSlug="seo_tiffin_dighori"
      localAreas={[
        "Sarvashree Nagar",
        "Dighori Naka",
        "Hudkeshwar Road",
        "Umred Road",
        "Narsala",
        "Manewada",
        "Sakardara",
        "Besa",
      ]}
      cards={[
        {
          badge: "Daily Bestseller",
          title: "Standard Veg Thali Box",
          priceText: "₹80",
          unitText: "per meal box",
          description:
            "Balanced everyday lunch or dinner with zero palm oil and fresh chakki atta fulkas.",
          bullets: [
            "2 Seasonal Sabzi + Dal Fry / Tadka",
            "Jeera / Steamed Rice",
            "4 Soft Chakki Atta Fulka Roti",
            "Fresh Salad & Homemade Pickle",
          ],
          estimatedValue: 80,
          leadType: "tiffin",
          whatsappMessage:
            "Namaste Hari Food Hospitality! 🙏 I want to order the *₹80 Standard Veg Thali Box* in Dighori / Sarvashree Nagar.",
        },
        {
          badge: "Chef's Signature",
          title: "Deluxe Paneer & Sweet Thali",
          priceText: "₹120",
          unitText: "per meal box",
          description:
            "Executive feast box featuring rich paneer gravy, dal makhani, pulao & traditional sweet.",
          bullets: [
            "Rich Paneer Sabzi + Dry Veg",
            "Dal Makhani / Special Tadka",
            "Fragrant Pulao + 4 Butter Roti",
            "Hot Sweet, Papad & Salad",
          ],
          estimatedValue: 120,
          leadType: "tiffin",
          whatsappMessage:
            "Namaste Hari Food Hospitality! 🙏 I want to order the *₹120 Deluxe Paneer & Sweet Thali Box* in Dighori, Nagpur.",
        },
        {
          badge: "First-Time Special",
          title: "Taste Before Subscribing Trial",
          priceText: "₹99",
          unitText: "one-time trial box",
          description:
            "Experience our Daily Mega Kitchen quality, packaging & taste before picking a monthly plan.",
          bullets: [
            "Special Paneer + Seasonal Sabzi",
            "Dal Fry & Jeera Rice",
            "4 Ghee Fulka Roti + Sweet",
            "Free delivery in Dighori & Sarvashree Nagar",
          ],
          estimatedValue: 99,
          leadType: "tiffin",
          whatsappMessage:
            "Namaste Hari Food Hospitality! 🙏 I want to book the *₹99 First-Time Trial Meal* in Dighori, Nagpur.",
        },
      ]}
      faqs={[
        {
          q: "What are the daily Lunch & Dinner booking cut-off times in Dighori?",
          a: "Lunch bookings close at 11:30 AM (delivered 12:15–1:00 PM) and Dinner bookings close at 7:30 PM (delivered 8:00–8:45 PM).",
        },
        {
          q: "Do you offer Jain / No-Onion-Garlic or Less Spicy tiffins?",
          a: "Yes! Both Jain / No-Onion-Garlic and Less Spicy preparations are available at zero extra cost in dedicated pure-veg vessels.",
        },
        {
          q: "Where is Hari Food Hospitality kitchen located?",
          a: "Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Hariom Caterers, Nagpur – 440034 (FSSAI Lic. No: 21526055000258).",
        },
      ]}
    />
  );
}
