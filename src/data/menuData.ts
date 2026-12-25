export interface BrandInfo {
  name: string;
  kitchenName: string;
  cateringBrandName: string;
  managingDirector: string;
  primaryPhone: string;
  primaryWhatsApp: string;
  secondaryPhone: string;
  instagram: string;
  fssai: string;
  address: string;
  agencyName: string;
  agencyUrl: string;
}

export const BRAND_INFO: BrandInfo = {
  name: "Hari Food Hospitality",
  kitchenName: "Hari Om Caterers (Hari Food Hospitality) — Nagpur",
  cateringBrandName: "Hari Om Caterers",
  managingDirector: "Nikhil Yerguntwar",
  primaryPhone: "+91 9145097535",
  primaryWhatsApp: "919145097535",
  secondaryPhone: "+91 7843095364",
  instagram: "@hari_omcaterers",
  fssai: "21526055000258",
  address:
    "Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Hariom Caterers, Nagpur – 440034",
  agencyName: "Coderware Technologies",
  agencyUrl: "https://coderware.in",
};

export interface KitchenSettings {
  lunchCutoffTime: string; // HH:mm 24h
  dinnerCutoffTime: string; // HH:mm 24h
  lunchAvailable: boolean;
  dinnerAvailable: boolean;
  todaySpecialTitle: string;
  todaySpecialSubtitle: string;
  standardThaliPrice: number;
  deluxeThaliPrice: number;
  trialThaliPrice: number;
  pgOneTimePrice: number;
  pgTwoTimePrice: number;
}

export const DEFAULT_KITCHEN_SETTINGS: KitchenSettings = {
  lunchCutoffTime: "11:30",
  dinnerCutoffTime: "19:30",
  lunchAvailable: true,
  dinnerAvailable: true,
  todaySpecialTitle: "Shahi Paneer Butter Masala & Dal Tadka",
  todaySpecialSubtitle:
    "Freshly churned paneer in rich tomato-cashew gravy, Dal Tadka, Jeera Rice, 4 hot Chakki Atta Fulkas, Salad & Pickle.",
  standardThaliPrice: 80,
  deluxeThaliPrice: 120,
  trialThaliPrice: 99,
  pgOneTimePrice: 2200,
  pgTwoTimePrice: 4000,
};

export interface TiffinPlan {
  id: string;
  name: string;
  badge?: string;
  subtitle: string;
  defaultPrice: number;
  priceKey?: keyof Pick<
    KitchenSettings,
    | "standardThaliPrice"
    | "deluxeThaliPrice"
    | "trialThaliPrice"
    | "pgOneTimePrice"
    | "pgTwoTimePrice"
  >;
  unitLabel: string;
  items: string[];
  customizableNote?: string;
  featured?: boolean;
}

export const TIFFIN_PLANS: TiffinPlan[] = [
  {
    id: "standard-thali",
    name: "Standard Veg Thali Box",
    badge: "Daily Bestseller",
    subtitle: "Wholesome everyday Ghar Ka Khana crafted in pure sunflower oil",
    defaultPrice: 80,
    priceKey: "standardThaliPrice",
    unitLabel: "per box",
    items: [
      "2 Seasonal Sabzi",
      "Dal Fry / Dal Tadka",
      "Jeera / Steamed Rice",
      "4 Fresh Chakki Atta Fulka Roti",
      "Fresh Salad & Homemade Pickle",
    ],
    featured: false,
  },
  {
    id: "deluxe-thali",
    name: "Deluxe Paneer & Sweet Thali Box",
    badge: "Chef's Signature",
    subtitle: "Executive feast thali with rich paneer gravy, dal makhani & sweet",
    defaultPrice: 120,
    priceKey: "deluxeThaliPrice",
    unitLabel: "per box",
    items: [
      "Rich Paneer Sabzi",
      "Dry Seasonal Veg",
      "Dal Makhani / Special Tadka",
      "Fragrant Pulao",
      "4 Butter Roti",
      "Traditional Sweet, Roasted Papad & Salad",
    ],
    featured: true,
  },
  {
    id: "pg-trial-meal",
    name: "First-Time Student / PG Trial Meal",
    badge: "Limited First Order",
    subtitle: "Taste Ghar Ka Khana before subscribing to a monthly plan",
    defaultPrice: 99,
    priceKey: "trialThaliPrice",
    unitLabel: "one-time trial",
    items: [
      "Special Paneer + Seasonal Sabzi",
      "Dal Fry & Steamed Jeera Rice",
      "4 Soft Ghee Fulka Roti",
      "Sweet Treat + Salad & Pickle",
    ],
  },
  {
    id: "pg-1-time",
    name: "PG / Hostel Monthly Plan (1-Time)",
    badge: "Lunch OR Dinner",
    subtitle: "Reliable daily tiffin delivered hot to hostels & PGs",
    defaultPrice: 2200,
    priceKey: "pgOneTimePrice",
    unitLabel: "/ month",
    customizableNote: "Rates customizable by kitchen",
    items: [
      "30 Meals (Lunch OR Dinner)",
      "Rotating Mon–Sun Homestyle Menu",
      "1-Tap Meal Pause / Skip Facility",
      "Pure Sunflower Oil & Chakki Atta",
    ],
  },
  {
    id: "pg-2-time",
    name: "PG / Hostel Full Plan (2-Time)",
    badge: "Most Popular for Students",
    subtitle: "Complete Lunch + Dinner nourishment every single day",
    defaultPrice: 4000,
    priceKey: "pgTwoTimePrice",
    unitLabel: "/ month",
    customizableNote: "Rates customizable by kitchen",
    items: [
      "60 Meals (Lunch + Dinner)",
      "Sunday Special Feast Included",
      "Flexible Pause & Carry-Forward Support",
      "Free Delivery in Dighori & Sarvashree Nagar",
    ],
    featured: true,
  },
];

export interface ThaliAddon {
  id: string;
  name: string;
  price: number;
  tag: string;
}

export const THALI_ADDONS: ThaliAddon[] = [
  { id: "addon-roti", name: "Extra 2 Fulka Roti", price: 15, tag: "+₹15" },
  { id: "addon-chaas", name: "Fresh Dahi / Masala Chaas", price: 20, tag: "+₹20" },
  { id: "addon-sweet", name: "Hot Gulab Jamun / Sweet", price: 25, tag: "+₹25" },
  { id: "addon-jain", name: "Jain / No-Onion-Garlic Prep", price: 0, tag: "Free" },
  { id: "addon-mild", name: "Less Spicy Prep", price: 0, tag: "Free" },
];

export interface BulkCorporateBox {
  id: string;
  name: string;
  badge: string;
  description: string;
  minQtyLabel: string;
  highlights: string[];
  estimatedBasePrice: number;
}

export const BULK_CORPORATE_BOXES: BulkCorporateBox[] = [
  {
    id: "bulk-25-50",
    name: "25 to 50 People Tiffin Parcel",
    badge: "Hostels • Offices • Meetings",
    description:
      "Hygienically packed hot meal boxes tailored for hostel floors, team lunches, family poojas, and workshops.",
    minQtyLabel: "25–50 Boxes",
    highlights: [
      "Spill-proof compartment packaging",
      "Custom Sabzi & Roti selection",
      "On-time Nagpur delivery van",
    ],
    estimatedBasePrice: 2500,
  },
  {
    id: "corp-govt",
    name: "Government Office & Corporate Meeting Food",
    badge: "25+ People Packages",
    description:
      "Executive-grade vegetarian lunch trays & conference thalis trusted by offices and institutional events.",
    minQtyLabel: "25+ Pax",
    highlights: [
      "GST / Official billing ready",
      "Uniform executive presentation",
      "Dedicated serving & setup option",
    ],
    estimatedBasePrice: 3750,
  },
  {
    id: "custom-snacks",
    name: "Custom Snacks Box",
    badge: "Seminars • Coaching • Events",
    description:
      "Crisp Samosa or spongy Khaman Dhokla paired with hot Gulab Jamun, crunchy Wafers, and chilled Fruit Juice.",
    minQtyLabel: "Min 25 Boxes",
    highlights: [
      "Samosa / Dhokla (Choice)",
      "Gulab Jamun + Wafers",
      "Sealed Tetra Juice + Tissue",
    ],
    estimatedBasePrice: 2000,
  },
  {
    id: "festive-dryfruits",
    name: "Festive Dry Fruits Box",
    badge: "Corporate & Wedding Gifting",
    description:
      "Royal luxury assorted dry fruit hampers curated for Diwali, weddings, VIP guests, and corporate milestones.",
    minQtyLabel: "Custom Orders",
    highlights: [
      "Premium Almonds, Cashews & Pistachios",
      "Branded gold-foil gift box",
      "Bulk corporate pricing",
    ],
    estimatedBasePrice: 5000,
  },
];

export interface MenuVariant {
  label: string;
  price: number;
}

export interface AlaCarteItem {
  id: string;
  name: string;
  category: "south-indian" | "pizza-fastfood" | "indo-chinese";
  subCategory?: string;
  description?: string;
  variants: MenuVariant[];
  bestseller?: boolean;
}

export const ALA_CARTE_MENU: AlaCarteItem[] = [
  // 1. South Indian Delights
  {
    id: "si-idli",
    name: "Steamed Idli",
    category: "south-indian",
    subCategory: "Idli & Vada",
    description: "Fluffy fermented rice-lentil cakes with hot sambar & coconut chutney.",
    variants: [
      { label: "2 Pcs", price: 35 },
      { label: "4 Pcs", price: 60 },
    ],
  },
  {
    id: "si-fried-idli",
    name: "Fried Idli",
    category: "south-indian",
    subCategory: "Idli & Vada",
    description: "Golden pan-tossed idli cubes tempered with mustard, curry leaves & podi.",
    variants: [
      { label: "2 Pcs", price: 40 },
      { label: "4 Pcs", price: 70 },
    ],
  },
  {
    id: "si-sambar-vada",
    name: "Sambar Vada",
    category: "south-indian",
    subCategory: "Idli & Vada",
    description: "Crispy medu vada dunked in aromatic drumstick sambar.",
    variants: [
      { label: "2 Pcs", price: 40 },
      { label: "4 Pcs", price: 70 },
    ],
  },
  {
    id: "si-upma",
    name: "Upma",
    category: "south-indian",
    subCategory: "Breakfast Classics",
    description: "Roasted semolina tempered with cashews, curry leaves & veggies.",
    variants: [{ label: "Plate", price: 40 }],
  },
  {
    id: "si-uttapam",
    name: "Uttapam",
    category: "south-indian",
    subCategory: "Breakfast Classics",
    description: "Thick crisp-edged rice pancake topped with fresh onion, tomato & coriander.",
    variants: [{ label: "Plate", price: 70 }],
  },
  {
    id: "si-masala-dosa",
    name: "Masala Dosa",
    category: "south-indian",
    subCategory: "Signature Dosas",
    description: "Crisp golden crepe filled with spiced potato bhaji, sambar & chutneys.",
    variants: [{ label: "Single", price: 60 }],
    bestseller: true,
  },
  {
    id: "si-benne-dosa",
    name: "Benne Dosa",
    category: "south-indian",
    subCategory: "Signature Dosas",
    description: "Davangere-style rich white-butter roasted dosa, crisp outside & velvety inside.",
    variants: [{ label: "Single", price: 70 }],
    bestseller: true,
  },
  {
    id: "si-loni-dosa",
    name: "Loni Dosa",
    category: "south-indian",
    subCategory: "Signature Dosas",
    description: "Soft sponge dosas finished with fresh white butter & chutney.",
    variants: [{ label: "3 Pcs", price: 60 }],
  },
  {
    id: "si-jini-dosa",
    name: "Jini Dosa",
    category: "south-indian",
    subCategory: "Fusion Dosas",
    description: "Mumbai street-style loaded schezwan vegetable & melted cheese dosa rolls.",
    variants: [{ label: "Single", price: 110 }],
  },
  {
    id: "si-cheese-dosa",
    name: "Cheese Dosa",
    category: "south-indian",
    subCategory: "Fusion Dosas",
    description: "Crisp dosa generously layered with molten cheddar-mozzarella cheese.",
    variants: [{ label: "Single", price: 130 }],
  },
  {
    id: "si-paneer-cheese-dosa",
    name: "Paneer Cheese Dosa",
    category: "south-indian",
    subCategory: "Fusion Dosas",
    description: "Spiced grated paneer, veggies & loaded cheese inside a crisp golden dosa.",
    variants: [{ label: "Single", price: 150 }],
    bestseller: true,
  },
  {
    id: "si-pizza-hut-dosa",
    name: "Pizza Hut Dosa",
    category: "south-indian",
    subCategory: "Fusion Dosas",
    description: "Thick crisp dosa base baked with pizza sauce, herbs, capsicum, corn & cheese.",
    variants: [{ label: "Single", price: 150 }],
  },

  // 2. Pizza, Sandwich, Burger & Pasta
  {
    id: "pf-pizza-corn-capsicum",
    name: "Corn Capsicum Pizza",
    category: "pizza-fastfood",
    subCategory: "Pizza",
    description: "Sweet golden corn & crunchy green capsicum on mozzarella crust.",
    variants: [{ label: "Regular", price: 130 }],
  },
  {
    id: "pf-pizza-paneer-tikka",
    name: "Paneer Tikka Pizza",
    category: "pizza-fastfood",
    subCategory: "Pizza",
    description: "Char-spiced paneer tikka cubes, red onions & melted mozzarella.",
    variants: [{ label: "Regular", price: 150 }],
    bestseller: true,
  },
  {
    id: "pf-pizza-corn-cheese",
    name: "Corn Cheese Pizza",
    category: "pizza-fastfood",
    subCategory: "Pizza",
    description: "Double-cheese indulgence topped with sweet golden corn kernels.",
    variants: [{ label: "Regular", price: 150 }],
  },
  {
    id: "pf-pizza-mushroom",
    name: "Mushroom Pizza",
    category: "pizza-fastfood",
    subCategory: "Pizza",
    description: "Garlic-herbed button mushrooms, bell peppers & rich mozzarella blend.",
    variants: [{ label: "Regular", price: 180 }],
  },
  {
    id: "pf-sandwich-paneer-tikka",
    name: "Paneer Tikka Sandwich",
    category: "pizza-fastfood",
    subCategory: "Grilled Sandwich",
    description: "Smoky paneer tikka, mint mayo & melted cheese grilled golden.",
    variants: [{ label: "Full", price: 130 }],
    bestseller: true,
  },
  {
    id: "pf-sandwich-cheese-corn",
    name: "Cheese Corn Sandwich",
    category: "pizza-fastfood",
    subCategory: "Grilled Sandwich",
    description: "Creamy sweet corn & spiced cheese stuffing toasted crisp.",
    variants: [{ label: "Full", price: 120 }],
  },
  {
    id: "pf-sandwich-veg",
    name: "Veg Sandwich",
    category: "pizza-fastfood",
    subCategory: "Grilled Sandwich",
    description: "Classic Bombay masala veggies with green chutney & butter.",
    variants: [{ label: "Full", price: 110 }],
  },
  {
    id: "pf-burger-paneer-tikka",
    name: "Paneer Tikka Burger",
    category: "pizza-fastfood",
    subCategory: "Burgers",
    description: "Crisp spiced paneer patty, crunchy slaw & signature tandoori sauce.",
    variants: [{ label: "Single", price: 110 }],
  },
  {
    id: "pf-burger-aalu-tikki",
    name: "Aalu Tikki Burger",
    category: "pizza-fastfood",
    subCategory: "Burgers",
    description: "Golden herb-potato tikki, fresh lettuce, tomato & creamy burger mayo.",
    variants: [{ label: "Single", price: 90 }],
  },
  {
    id: "pf-pasta-red",
    name: "Red Sauce Pasta",
    category: "pizza-fastfood",
    subCategory: "Pasta",
    description: "Penne tossed in slow-simmered tangy tomato-basil arrabbiata sauce.",
    variants: [{ label: "Bowl", price: 100 }],
  },
  {
    id: "pf-pasta-white",
    name: "White Sauce Pasta",
    category: "pizza-fastfood",
    subCategory: "Pasta",
    description: "Velvety Alfredo cream sauce with exotic veggies, oregano & parmesan notes.",
    variants: [{ label: "Bowl", price: 150 }],
    bestseller: true,
  },

  // 3. Indo-Chinese Menu (Half / Full Selector)
  {
    id: "ic-manchurian-gravy",
    name: "Veg Manchurian (Gravy)",
    category: "indo-chinese",
    subCategory: "Manchurian",
    description: "Crispy veg dumplings simmered in glossy soy-garlic coriander gravy.",
    variants: [
      { label: "Half", price: 60 },
      { label: "Full", price: 80 },
    ],
  },
  {
    id: "ic-dry-manchurian",
    name: "Dry Manchurian",
    category: "indo-chinese",
    subCategory: "Manchurian",
    description: "Wok-tossed crispy manchurian balls with spring onion & ginger-garlic.",
    variants: [
      { label: "Half", price: 60 },
      { label: "Full", price: 90 },
    ],
    bestseller: true,
  },
  {
    id: "ic-manchurian",
    name: "Manchurian",
    category: "indo-chinese",
    subCategory: "Manchurian",
    description: "Signature Hari Om Caterers classic veg manchurian.",
    variants: [
      { label: "Half", price: 60 },
      { label: "Full", price: 90 },
    ],
  },
  {
    id: "ic-sweet-manchurian",
    name: "Sweet Manchurian",
    category: "indo-chinese",
    subCategory: "Manchurian",
    description: "Mild tangy-sweet glazed veg manchurian ideal for kids & light palates.",
    variants: [
      { label: "Half", price: 65 },
      { label: "Full", price: 100 },
    ],
  },
  {
    id: "ic-fried-rice",
    name: "Fried Rice",
    category: "indo-chinese",
    subCategory: "Wok Rice",
    description: "High-flame wok-tossed long-grain rice with crunchy garden vegetables.",
    variants: [
      { label: "Half", price: 65 },
      { label: "Full", price: 100 },
    ],
  },
  {
    id: "ic-manchurian-rice",
    name: "Manchurian Rice",
    category: "indo-chinese",
    subCategory: "Wok Rice",
    description: "Smoky fried rice crowned with crispy manchurian balls & spicy sauce.",
    variants: [
      { label: "Half", price: 70 },
      { label: "Full", price: 110 },
    ],
    bestseller: true,
  },
  {
    id: "ic-chilli-paneer",
    name: "Chilli Paneer",
    category: "indo-chinese",
    subCategory: "Paneer & Starters",
    description: "Golden fried paneer cubes tossed with bell peppers, green chillies & soy.",
    variants: [{ label: "Full", price: 150 }],
    bestseller: true,
  },
  {
    id: "ic-paneer-65",
    name: "Paneer 65",
    category: "indo-chinese",
    subCategory: "Paneer & Starters",
    description: "South-meets-Chinese crispy spiced paneer tempered with curry leaves.",
    variants: [{ label: "Full", price: 180 }],
  },
  {
    id: "ic-crispy-veg",
    name: "Crispy Veg",
    category: "indo-chinese",
    subCategory: "Paneer & Starters",
    description: "Crunchy battered exotic veggies tossed in tangy chilli-garlic glaze.",
    variants: [
      { label: "Half", price: 90 },
      { label: "Full", price: 150 },
    ],
  },
  {
    id: "ic-veg-bhaji",
    name: "Veg Bhaji",
    category: "indo-chinese",
    subCategory: "Paneer & Starters",
    description: "Crispy golden assorted vegetable fritters served hot.",
    variants: [{ label: "Full", price: 120 }],
  },
];

export interface CateringCategoryGroup {
  title: string;
  items: string;
}

export interface CateringPackage {
  id: "basic" | "standard" | "platinum";
  name: string;
  tagline: string;
  tierBadge: string;
  prices: {
    500: number;
    700: number;
    1000: number;
  };
  categories: CateringCategoryGroup[];
}

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: "basic",
    name: "Basic Package",
    tagline: "Essential Royal Hospitality for Intimate Weddings & Family Functions",
    tierBadge: "Classic Tier",
    prices: {
      500: 150000,
      700: 175000,
      1000: 210000,
    },
    categories: [
      { title: "Soup", items: "Tomato / Hot & Sour" },
      { title: "Starter", items: "Crispy Veg, Hara Bhara Kebab" },
      { title: "Chat", items: "Pani Puri, Dahi Bhalla, Chutneys" },
      { title: "Chinese", items: "Veg Hakka Noodles, Manchurian" },
      {
        title: "Gravy",
        items:
          "Paneer Tikka Masala / Paneer Pasanda, Banarasi Kofta / Veg Kolhapuri / Mix Veg",
      },
      { title: "Dal", items: "Yellow Dal / Dal Tadka / Fry" },
      { title: "Rice", items: "Light Pulao / Jeera / Biryani Rice" },
      { title: "Roti", items: "Fulka, Masala / Palak / Ajwain Puri" },
      {
        title: "Sweets",
        items:
          "Rasgulla / Cham Cham / Gulab Jamun, Moong Dal Halwa / Kala Jaam, Ice Cream",
      },
      {
        title: "Accompaniments",
        items: "Green Salad, Aachar, Papad, 20L Mineral Water Can",
      },
    ],
  },
  {
    id: "standard",
    name: "Standard Package",
    tagline: "Grand Multi-Cuisine Celebration with Live South Indian & Chaat Counters",
    tierBadge: "Most Booked",
    prices: {
      500: 230000,
      700: 265000,
      1000: 300000,
    },
    categories: [
      {
        title: "Soup / Shake",
        items: "Cream of Tomato, Veg Noodles, Aam Panna, Mango Shake",
      },
      {
        title: "Starters",
        items:
          "Cheese Ball, Crispy Veg, Cheese Cigar Roll, Hara Bhara Kebab, Methi Corn Kebab",
      },
      {
        title: "Chat",
        items:
          "Corn Chat, Paan Patta Chat, Aloo Tikki, Ragda Petis, Dahi Bhalla, Pani Puri / Bhel",
      },
      {
        title: "South Indian Live",
        items: "Paneer / Moong Dal Chilla, Masala / Cheese Dosa",
      },
      {
        title: "Chinese",
        items: "Veg Hakka Noodles, Gobi Manchurian, Fried Rice",
      },
      {
        title: "Gravy",
        items:
          "Paneer Do Pyaza / Kasturi Paneer / Pasanda, Methi Mutter Malai",
      },
      { title: "Dry Veg", items: "Tawa Veg" },
      { title: "Dal", items: "Dal Tadka / Dal Makhni" },
      {
        title: "Rice",
        items: "Matar / Kashmiri Pulao / Biryani / Jeera Rice",
      },
      {
        title: "Indian Bread",
        items: "Naan, Tandoori Roti, Rumali Roti, Palak / Sadhi Puri, Fulka",
      },
      {
        title: "Sweets",
        items:
          "Kesar / Angur Rasmalai, Maal Puha Rabdi, Rabdi Jalebi, Gulabjamun, Halwa, 3-Flavor Ice Cream",
      },
      {
        title: "Namkeen & Salads",
        items: "Batata Wada, Mini Kachori, Aloo Cutlet, Green & Sprouted Salad, Other",
      },
    ],
  },
  {
    id: "platinum",
    name: "Platinum Package",
    tagline: "Ultra-Luxury Signature Feast with Live Counters, Italian & 5-Salad Bar",
    tierBadge: "Royal Prestige",
    prices: {
      500: 275000,
      700: 325000,
      1000: 420000,
    },
    categories: [
      {
        title: "Soup & Shakes",
        items:
          "Lemon Coriander, Cream of Tomato, Hot & Sour, Aam Panna, Mango Shake, Pineapple & Watermelon Juice",
      },
      {
        title: "Starters",
        items:
          "Tandoori Platter, Paneer Shashlik, Chilli Paneer, Spring Roll, Veg Lollipop, Cheese Ball, Crispy Veg, Harabhara Kebab",
      },
      {
        title: "Live Chat",
        items:
          "Paan Ki Chat, Corn Chat, Raj Kachori, Papdi / Katori Chat, Chole Aloo Tikki, Ragda Chat, Rajbhog Dahi Bhalla, Pani Puri / Bhel",
      },
      {
        title: "Chinese",
        items:
          "Hakka Noodles, Crispy Veg, Triple Fried Rice, Gobi & Paneer Schezwan Manchurian",
      },
      { title: "Italian", items: "Red / White Sauce Pasta, Garlic Bread" },
      {
        title: "Live Gravy",
        items:
          "Kalyani Paneer Roll / Kadhai Paneer / Paneer Tikka Masala Live, Veg Shyam Savera / Malai Kofta / Methi Mutter Malai, Veg Deewani Handi / Mix Veg / Masala Baigan",
      },
      {
        title: "Dry Veg",
        items: "Tawa Veg, Green Veg, Makke ki Roti Sarson ka Saag",
      },
      {
        title: "South Indian",
        items: "Hyderabadi, Cheese & Masala Dosa",
      },
      { title: "Dal", items: "Dal Makhani, Dal Tadka / Fry" },
      {
        title: "Rice",
        items:
          "Biryani, Mutter / Kashmiri Pulao, Jeera, Garlic, Dry Fruit Rice",
      },
      {
        title: "Roti Ki Tokri",
        items:
          "Garlic Butter / Naan Kulcha / Tandoori, Rumali Roti, Masala / Ajwain / Palak Puri, Fulka, Methi / Trikoni Paratha",
      },
      { title: "Chalbeli", items: "Pop Corn, Sugar Candy" },
      {
        title: "Sweets & Desserts",
        items:
          "Maal Puha Rabdi, Rabdi Jalebi, Shahi Rasmalai, Hot Kalakand, Tawa Sizzler Mithai, Mango Rasmalai, Bengali Sweets, Hot Gulabjamun, Halwa, Pista / Butterscotch Ice Cream, Kesar Kulfi, Coffee",
      },
      {
        title: "Namkeen",
        items: "Aloo Katlet, Batata Wada, Mini Kachori",
      },
      {
        title: "5-Salad Bar & Other",
        items:
          "Green, Sprouted, Russian, Broccoli, Italian Salads • 200ml Water Bottles, 20L Can, Aachar, Papad",
      },
    ],
  },
];

export type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface WeeklyDayMenu {
  dayKey: DayKey;
  dayFull: string;
  lunch: string;
  dinner: string;
  specialNote?: string;
}

export const DEFAULT_WEEKLY_MENU: WeeklyDayMenu[] = [
  {
    dayKey: "Mon",
    dayFull: "Monday",
    lunch: "Aloo Gobhi Dry, Moong Dal Tadka, Jeera Rice, 4 Fulka, Salad & Pickle",
    dinner: "Sev Bhaji, Toor Dal Fry, Steamed Rice, 4 Butter Fulka, Papad",
    specialNote: "Light Homestyle Start",
  },
  {
    dayKey: "Tue",
    dayFull: "Tuesday",
    lunch: "Matar Paneer, Chana Dal Fry, Jeera Rice, 4 Fulka, Fresh Salad",
    dinner: "Bhindi Masala, Dal Tadka, Steamed Rice, 4 Fulka, Roasted Papad",
    specialNote: "Tuesday Paneer Favorite",
  },
  {
    dayKey: "Wed",
    dayFull: "Wednesday",
    lunch: "Veg Kolhapuri, Yellow Dal Fry, Pulao, 4 Fulka, Masala Chaas",
    dinner: "Rajma Masala, Jeera Rice, 4 Soft Fulka, Onion Salad & Pickle",
    specialNote: "Mid-Week Energy Boost",
  },
  {
    dayKey: "Thu",
    dayFull: "Thursday",
    lunch: "Baingan Bharta / Seasonal Dry, Dal Tadka, Rice, 4 Fulka, Boondi Raita",
    dinner: "Palak Paneer, Dal Fry, Jeera Rice, 4 Butter Fulka, Salad",
    specialNote: "Iron-Rich Green Special",
  },
  {
    dayKey: "Fri",
    dayFull: "Friday",
    lunch: "Chole Masala, Mix Veg, Jeera Rice, 4 Fulka, Tamarind Chutney",
    dinner: "Kadhai Paneer, Dal Makhani, Peas Pulao, 4 Fulka, Sweet Treat",
    specialNote: "Friday Chef's Special",
  },
  {
    dayKey: "Sat",
    dayFull: "Saturday",
    lunch: "Aloo Methi, Panchratna Dal, Steamed Rice, 4 Fulka, Papad",
    dinner: "Veg Manchurian / Fried Rice OR Aloo Matar + 4 Fulka + Pickle",
    specialNote: "Weekend Comfort Twist",
  },
  {
    dayKey: "Sun",
    dayFull: "Sunday",
    lunch: "Sunday Royal Feast: Shahi Paneer, Veg Biryani, Raita, 4 Butter Fulka, Hot Gulab Jamun",
    dinner: "Special Pav Bhaji / Khichdi Kadhi & Crispy Papad",
    specialNote: "Sunday Royal Feast",
  },
];

export interface DeliveryZone {
  id: string;
  name: string;
  distanceLabel: string;
  lunchSlot: string;
  dinnerSlot: string;
  deliveryFee: string;
  status: "Instant Free Zone" | "Express Tiffin Zone" | "Bulk & Scheduled Zone";
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "sarvashree-nagar",
    name: "Sarvashree Nagar",
    distanceLabel: "0.2 km • Kitchen Home Base",
    lunchSlot: "12:15 PM – 12:45 PM",
    dinnerSlot: "8:00 PM – 8:30 PM",
    deliveryFee: "Free",
    status: "Instant Free Zone",
  },
  {
    id: "dighori-naka",
    name: "Dighori Naka",
    distanceLabel: "1.1 km • 5 mins away",
    lunchSlot: "12:20 PM – 12:55 PM",
    dinnerSlot: "8:05 PM – 8:40 PM",
    deliveryFee: "Free",
    status: "Instant Free Zone",
  },
  {
    id: "hudkeshwar-road",
    name: "Hudkeshwar Road",
    distanceLabel: "2.4 km • 8 mins away",
    lunchSlot: "12:30 PM – 1:10 PM",
    dinnerSlot: "8:15 PM – 8:50 PM",
    deliveryFee: "Free on Plans",
    status: "Express Tiffin Zone",
  },
  {
    id: "umred-road",
    name: "Umred Road",
    distanceLabel: "2.0 km • 7 mins away",
    lunchSlot: "12:25 PM – 1:00 PM",
    dinnerSlot: "8:10 PM – 8:45 PM",
    deliveryFee: "Free on Plans",
    status: "Express Tiffin Zone",
  },
  {
    id: "narsala",
    name: "Narsala",
    distanceLabel: "3.2 km • 10 mins away",
    lunchSlot: "12:40 PM – 1:15 PM",
    dinnerSlot: "8:20 PM – 9:00 PM",
    deliveryFee: "Free on 2+ Tiffins",
    status: "Express Tiffin Zone",
  },
  {
    id: "besa",
    name: "Besa",
    distanceLabel: "5.2 km • 15 mins away",
    lunchSlot: "12:50 PM – 1:30 PM",
    dinnerSlot: "8:30 PM – 9:15 PM",
    deliveryFee: "Nominal / Free Bulk",
    status: "Bulk & Scheduled Zone",
  },
  {
    id: "manewada",
    name: "Manewada",
    distanceLabel: "3.8 km • 12 mins away",
    lunchSlot: "12:40 PM – 1:20 PM",
    dinnerSlot: "8:20 PM – 9:00 PM",
    deliveryFee: "Free on Plans",
    status: "Express Tiffin Zone",
  },
  {
    id: "sakardara",
    name: "Sakardara",
    distanceLabel: "4.0 km • 12 mins away",
    lunchSlot: "12:45 PM – 1:25 PM",
    dinnerSlot: "8:25 PM – 9:05 PM",
    deliveryFee: "Free on Plans",
    status: "Express Tiffin Zone",
  },
];

export const KITCHEN_PILLARS = [
  {
    id: "pure-veg",
    title: "100% Pure Veg Kitchen",
    subtitle: "Dedicated Satvik & Pure-Veg Vessels",
    description:
      "Zero cross-contamination. Dedicated prep stations, separate Jain/No-Onion-Garlic cookware, and sacred culinary discipline.",
    metric: "100% Pure Veg",
  },
  {
    id: "fssai",
    title: "FSSAI Certified",
    subtitle: "Reg. No. 21526055000258",
    description:
      "Audited stainless-steel catering commissary in Sarvashree Nagar operating with food-grade storage and uniformed plating.",
    metric: "FSSAI 21526055000258",
  },
  {
    id: "sunflower-oil",
    title: "Pure Sunflower Oil",
    subtitle: "Zero Palm Oil • Zero Reused Oil",
    description:
      "Every banquet gravy, live starter, and snack batch is cooked fresh daily using cholesterol-friendly pure sunflower oil.",
    metric: "Zero Palm Oil",
  },
  {
    id: "chakki-atta",
    title: "Fresh Chakki Atta",
    subtitle: "Hot Live Fulkas & Indian Breads",
    description:
      "Stone-ground MP Sharbati wheat kneaded fresh before every event batch so fulkas, naans, and rotis stay soft.",
    metric: "Freshly Ground Daily",
  },
];

// --- CATERING SHORT MENU, EXECUTIVE BOX TRAYS & SNACKS MENUS ---

export interface ShortMenuSlab {
  id: string;
  personsLabel: string;
  minPersons: number;
  maxPersons: number;
  price: number;
}

export const SHORT_MENU_SLABS: ShortMenuSlab[] = [
  { id: "slab-15-25", personsLabel: "15 – 25 Persons", minPersons: 15, maxPersons: 25, price: 10000 },
  { id: "slab-26-50", personsLabel: "26 – 50 Persons", minPersons: 26, maxPersons: 50, price: 18000 },
  { id: "slab-51-70", personsLabel: "51 – 70 Persons", minPersons: 51, maxPersons: 70, price: 23000 },
  { id: "slab-71-100", personsLabel: "71 – 100 Persons", minPersons: 71, maxPersons: 100, price: 28000 },
];

export interface ShortMenuOption {
  number: number;
  title: string;
  items: string;
  tag: string;
}

export const SHORT_MENU_OPTIONS: ShortMenuOption[] = [
  {
    number: 1,
    title: "Punjabi Chole Feast",
    items: "Chola Bhatura, Dahi Wada, Gulab Jamun, Veg Pulao",
    tag: "Party Favorite",
  },
  {
    number: 2,
    title: "Mumbai Chowpatty Combo",
    items: "Pav Bhaji, Tawa Pulao, Boondi Raita, Rasgulla",
    tag: "Crowd Pleaser",
  },
  {
    number: 3,
    title: "South Indian Delight",
    items: "Masala Dosa, Sambar, Chutney, Dahi Bhat, One Sweet",
    tag: "Light & Crisp",
  },
  {
    number: 4,
    title: "Indo-Chinese Wok Party",
    items: "Veg Noodles, Veg Manchurian, Veg Fried Rice, Ice Cream",
    tag: "Youth Favorite",
  },
  {
    number: 5,
    title: "Shahi Paratha & Biryani",
    items: "Stuff Paratha, Veg Biryani, Dahi Wada, One Sweet",
    tag: "Rich Spread",
  },
  {
    number: 6,
    title: "Nagpur Vidarbha Traditional",
    items: "Baigan Bharta, Bhakri, Gola Bhat, Kadhi, Jalebi",
    tag: "Regional Hit",
  },
  {
    number: 7,
    title: "Classic Comfort Thali",
    items: "Seasonal Veg (Non-Paneer), Dal Fry, Rice, Fulka, One Sweet",
    tag: "Home Style",
  },
  {
    number: 8,
    title: "Royal Chaat Carnival",
    items: "Pani Puri, Dahi Papdi, Ragda Pattice & One Sweet",
    tag: "Live Stalls",
  },
  {
    number: 9,
    title: "Kids & Cafe Fusion",
    items: "Mini Pizza, Pasta (Red + White), Tawa Pulao, Ice Cream",
    tag: "Birthday Special",
  },
  {
    number: 10,
    title: "Satvik Upavas Special",
    items: "Rajgira Puri, Jeera Aloo, Bhagar, Aamti, Batata Shira",
    tag: "Fasting Menu",
  },
];

export interface BoxPackedTray {
  id: string;
  name: string;
  price: number;
  items: string;
  badge?: string;
}

export const BOX_PACKED_TRAYS: BoxPackedTray[] = [
  {
    id: "tray-special-veg",
    name: "Special Veg Tray (Box Packed)",
    price: 360,
    badge: "Royal Executive",
    items:
      "4 Fulka, Veg Pulao, Paneer Veg, Seasonal Veg (Non-Paneer), Dal Fry, Pickle, Onion, Lemon, Sprouts, 2 Pc Sweets, Dahi Katori, Papad, Cut Fruits",
  },
  {
    id: "tray-veg",
    name: "Veg Tray (Box Packed)",
    price: 340,
    badge: "Most Ordered",
    items:
      "2 Paratha / 3 Fulka, Veg Pulao, Paneer Veg, Seasonal Veg (Non-Paneer), Dal Fry, 2 Pc Sweets or Cut Fruits, Pickle, Onion, Lemon, Papad",
  },
  {
    id: "tray-vardhadi",
    name: "Vardhadi Veg Tray (Box Packed)",
    price: 250,
    badge: "Nagpur Special",
    items:
      "2 Bhakri, Jhunka, Masala Bhat, Baigan Bharta, Thecha, Onion, Lemon, Papad, Chirota (2 Pc)",
  },
  {
    id: "tray-mini-veg",
    name: "Mini Veg Tray",
    price: 200,
    items:
      "2 Fulka, Veg Pulao, Paneer Veg, Seasonal Veg (Non-Paneer), Dal Fry, 1 Pc Sweet, Pickle, Onion, Lemon",
  },
  {
    id: "tray-economy-veg",
    name: "Economy Veg Tray",
    price: 150,
    badge: "Value Corporate",
    items:
      "2 Fulka, Veg Pulao, Paneer Veg, Seasonal Veg (Non-Paneer), Dal Fry, 1 Pc Sweet, Pickle, Onion, Lemon",
  },
  {
    id: "tray-upavas",
    name: "Upavas Tray (Box Packed)",
    price: 300,
    badge: "Vrat / Pooja",
    items:
      "Sabudana Khichadi, Aloo Bhaji, Thalipeeth, 1 Pc Sweet, Dahi Chutney, Dahi",
  },
  {
    id: "tray-mini-upavas",
    name: "Mini Upavas Tray (Box Packed)",
    price: 250,
    items:
      "Sabudana Khichadi, Aloo Bhaji, 1 Thalipeeth, 1 Pc Sweet, Dahi Chutney, Dahi",
  },
  {
    id: "tray-diet",
    name: "Diet Tray",
    price: 250,
    badge: "Low-Oil Clean",
    items:
      "2 Small Bhakri, Unpolished Rice, Jeera Dal, 1 Green Leafy Veg, 1 Normal Veg, Soaked Sprouts, Methi & Garlic, Lemon, Papaya or Pineapple",
  },
  {
    id: "tray-executive",
    name: "Executive Tray",
    price: 120,
    badge: "Meeting Starter",
    items:
      "2 Small Fulka, Plain Basmati Rice, Normal Veg, Dal Fry, Koshimbir, 1 Pc Sweet, Onion, Lemon, Pickle",
  },
];

export interface SnacksTier {
  id: string;
  peopleLabel: string;
  minPeople: number;
  maxPeople: number;
  ratePerPerson: number;
}

export const SNACKS_TIERS: SnacksTier[] = [
  {
    id: "snacks-25-50",
    peopleLabel: "25 to 50 People",
    minPeople: 25,
    maxPeople: 50,
    ratePerPerson: 250,
  },
  {
    id: "snacks-50-200",
    peopleLabel: "50 to 200 People",
    minPeople: 50,
    maxPeople: 200,
    ratePerPerson: 200,
  },
];

export interface SnacksComboOption {
  number: number;
  title: string;
  items: string;
}

export const SNACKS_COMBO_OPTIONS: SnacksComboOption[] = [
  {
    number: 1,
    title: "South Indian & Tea Breakfast",
    items: "Idli, Wada, Sambar, Chutney, Tea, Coffee, Bread-Butter",
  },
  {
    number: 2,
    title: "Mumbai Street & Upma Combo",
    items: "Upma, Vadapav, Lasan Chutney, Tea, Coffee",
  },
  {
    number: 3,
    title: "Paratha & Grilled Sandwich",
    items: "Aloo Paratha, Veg Sandwich, Tea, Coffee",
  },
  {
    number: 4,
    title: "Nagpur Classic Poha & Rassa",
    items: "Aloo Poha, Chana Rassa, Batata Vada, Tea, Coffee",
  },
  {
    number: 5,
    title: "Pure Upavas / Fasting Hi-Tea",
    items:
      "Bhagar, Aamti, Sabudana Vada or Upvas Thalipeeth, Dahi Chutney, Tea, Coffee",
  },
];
