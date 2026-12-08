import type { Metadata } from "next";
import { SeoLandingShell } from "@/components/SeoLandingShell";

export const metadata: Metadata = {
  title: "PG & Hostel Mess in Sarvashree Nagar & Dighori, Nagpur (₹99 Trial)",
  description:
    "Best hygienic pure-veg PG & student hostel tiffin mess in Sarvashree Nagar & Dighori, Nagpur. Try our ₹99 Trial Meal, ₹2,200/mo 1-Time Plan, or ₹4,000/mo 2-Time Full Meal Plan with 1-tap meal pause.",
  keywords: [
    "PG Mess Sarvashree Nagar Nagpur",
    "Hostel Tiffin Service Dighori",
    "Student Mess Near Dighori Naka",
    "Monthly Tiffin Plan Nagpur",
    "Hari Food Hospitality PG Mess",
  ],
  alternates: { canonical: "/pg-hostel-mess-sarvashree-nagar" },
};

export default function PgHostelMessPage() {
  return (
    <SeoLandingShell
      eyebrow="Students & PG Hostels • Sarvashree Nagar & Dighori"
      headline="Hygienic PG & Hostel Mess in"
      highlightText="Sarvashree Nagar"
      subheadline="Tired of oily hostel food? Switch to Hari Food Hospitality Daily Mega Kitchen — rotating Monday–Sunday Ghar Ka Khana menus, 1-tap meal pause when you travel home, and our HARI-FRIEND20 hostel referral reward."
      heroImage="/images/mega-kitchen.jpg"
      primaryCtaLabel="View Mon–Sun Weekly Mess Menu"
      primaryCtaHref="/tiffin#tiffin"
      secondaryWhatsAppText="Namaste Hari Food Hospitality! 🙏 I am a PG / Hostel student looking for the ₹99 Trial Meal & Monthly Mess Plan in Sarvashree Nagar."
      secondaryEstimatedValue={99}
      secondaryLeadType="tiffin"
      sourceSlug="seo_pg_hostel_mess"
      localAreas={[
        "Sarvashree Nagar Hostels",
        "Dighori Naka PGs",
        "Hudkeshwar Road",
        "Umred Road",
        "Narsala",
        "Manewada",
        "Sakardara",
      ]}
      cards={[
        {
          badge: "First Order Offer",
          title: "Student / PG Trial Meal",
          priceText: "₹99",
          unitText: "taste before subscribing",
          description:
            "Sample our quality, portion size & hygiene in your hostel before committing to a monthly plan.",
          bullets: [
            "Paneer + Seasonal Sabzi",
            "Dal Fry & Steamed Jeera Rice",
            "4 Soft Chakki Atta Fulka Roti",
            "Sweet Treat + Salad & Pickle",
          ],
          estimatedValue: 99,
          leadType: "tiffin",
          whatsappMessage:
            "Namaste! 🙏 I want to claim the *₹99 Student / PG Trial Meal* (Code: HARI-FRIEND20).",
        },
        {
          badge: "Lunch OR Dinner",
          title: "PG 1-Time Monthly Plan",
          priceText: "₹2,200",
          unitText: "/ month (30 meals)",
          description:
            "Ideal for students & interns who need either Lunch OR Dinner delivered hot daily.",
          bullets: [
            "Rotating Mon–Sun Homestyle Menu",
            "1-Tap Meal Pause / Skip Facility",
            "Pure Sunflower Oil & Fresh Atta",
            "Rates customizable by kitchen",
          ],
          estimatedValue: 2200,
          leadType: "tiffin",
          whatsappMessage:
            "Namaste! 🙏 I want to subscribe to the *PG 1-Time Monthly Plan (₹2,200/mo)*.",
        },
        {
          badge: "Most Popular",
          title: "PG 2-Time Full Meal Plan",
          priceText: "₹4,000",
          unitText: "/ month (60 meals)",
          description:
            "Complete Lunch + Dinner nourishment including Sunday Royal Feast & flexible meal pause.",
          bullets: [
            "60 Fresh Meals (Lunch + Dinner)",
            "Sunday Royal Feast Included",
            "Free Delivery in Sarvashree Nagar & Dighori",
            "Share HARI-FRIEND20 with roommates",
          ],
          estimatedValue: 4000,
          leadType: "tiffin",
          whatsappMessage:
            "Namaste! 🙏 I want to subscribe to the *PG 2-Time Full Meal Plan (₹4,000/mo)*.",
        },
      ]}
      faqs={[
        {
          q: "What happens if I skip Lunch or Dinner when going home or fasting?",
          a: "Use our 1-Tap 'Pause Meal' button anytime before cut-off to alert the kitchen on WhatsApp so your meal credit stays safe.",
        },
        {
          q: "Do you offer PG / Hostel roommate referral benefits?",
          a: "Yes! Share referral code HARI-FRIEND20 with your hostel mates for instant bonus perks on trial & monthly plans.",
        },
        {
          q: "Is the food heavy or oily like commercial messes?",
          a: "Never. We use 100% Pure Sunflower Oil (zero palm oil) and freshly ground MP Sharbati Chakki Atta so it digests lightly like home food.",
        },
      ]}
    />
  );
}
