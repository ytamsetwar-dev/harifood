export interface GalleryExhibit {
  id: string;
  title: string;
  subtitle: string;
  category: "kitchen" | "dishes" | "catering";
  tag: string;
  image: string;
  aspect: "wide" | "tall" | "square";
  locationNote: string;
}

export const GALLERY_EXHIBITS: GalleryExhibit[] = [
  {
    id: "real-kitchen-wall",
    title: "Hari Om Caterers — Sarvashree Nagar Kitchen",
    subtitle:
      "Our real spotless stainless-steel kitchen, illuminated LED brand counter, and Rajasthani sandstone heritage mural.",
    category: "kitchen",
    tag: "Real Kitchen • Nagpur",
    image: "/images/kitchen-wall.jpg",
    aspect: "wide",
    locationNote: "Plot No. 16, Sarvashree Nagar",
  },
  {
    id: "stainless-mega-kitchen",
    title: "Stainless Steel Preparation Bay",
    subtitle:
      "High-volume pure-vegetarian cooking zone running on Pure Sunflower Oil & fresh MP Sharbati Chakki Atta.",
    category: "kitchen",
    tag: "FSSAI 21526055000258",
    image: "/images/mega-kitchen.jpg",
    aspect: "tall",
    locationNote: "Hari Om Caterers • Nagpur",
  },
  {
    id: "royal-brass-thali",
    title: "Royal Brass Platter Presentation",
    subtitle:
      "Slow-simmered Shahi Paneer, Dal Tadka, Saffron Pulao & butter fulkas for VIP & wedding seating.",
    category: "dishes",
    tag: "Signature Service",
    image: "/images/hero-thali.jpg",
    aspect: "square",
    locationNote: "VIP & Reception Dining",
  },
  {
    id: "south-indian-tawa",
    title: "Live Tawa Crisp Benne & Masala Dosa",
    subtitle:
      "Golden fermented batter roasted in white butter with drumstick sambar & coconut chutney.",
    category: "dishes",
    tag: "South Indian Live",
    image: "/images/south-indian.jpg",
    aspect: "square",
    locationNote: "Fresh Kitchen Menu",
  },
  {
    id: "grand-banquet-setup",
    title: "Hari Om Caterers (Hari Food Hospitality) — Grand Wedding Setup",
    subtitle:
      "Turnkey hammered-brass chafing counters and floral banquet styling for 500–1,500+ plate celebrations.",
    category: "catering",
    tag: "Hari Om Caterers",
    image: "/images/grand-catering.jpg",
    aspect: "wide",
    locationNote: "Nagpur Events & Weddings",
  },
  {
    id: "royal-feast-spread",
    title: "Candlelit Pure-Veg Banquet Spread",
    subtitle:
      "Multi-cuisine hospitality crafted for weddings, corporate summits & family milestones.",
    category: "catering",
    tag: "Royal Banquet",
    image: "/images/hero-banner-4k.jpg",
    aspect: "square",
    locationNote: "Event Wing",
  },
];
