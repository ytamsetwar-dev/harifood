export interface CateringDishCategory {
  title: string;
  dishes: string[];
}

export type CateringTierId = "small" | "basic" | "standard" | "platinum";

export const CATERING_CUSTOM_MENUS: Record<
  CateringTierId,
  CateringDishCategory[]
> = {
  small: [
    {
      title: "Soup & Welcome Drink",
      dishes: ["Cream of Tomato Soup", "Hot & Sour Soup", "Fresh Aam Panna"],
    },
    {
      title: "Starters",
      dishes: ["Hara Bhara Kebab", "Crispy Veg", "Veg Manchurian Dry"],
    },
    {
      title: "Main Gravy & Dal",
      dishes: [
        "Paneer Butter Masala",
        "Mix Veg / Veg Kolhapuri",
        "Dal Tadka / Dal Fry",
      ],
    },
    {
      title: "Rice & Roti",
      dishes: ["Jeera Rice", "Matar Pulao", "Fresh Chakki Atta Fulka", "Masala Puri"],
    },
    {
      title: "Sweets & Salad",
      dishes: ["Hot Gulab Jamun", "Vanilla Ice Cream", "Green Salad, Papad & Aachar"],
    },
  ],
  basic: [
    { title: "Soup", dishes: ["Tomato Soup", "Hot & Sour Soup"] },
    { title: "Starter", dishes: ["Crispy Veg", "Hara Bhara Kebab"] },
    { title: "Chat", dishes: ["Pani Puri", "Dahi Bhalla", "Assorted Chutneys"] },
    { title: "Chinese", dishes: ["Veg Hakka Noodles", "Veg Manchurian"] },
    {
      title: "Main Gravy",
      dishes: [
        "Paneer Tikka Masala",
        "Paneer Pasanda",
        "Banarasi Kofta",
        "Veg Kolhapuri",
        "Mix Veg",
      ],
    },
    { title: "Dal", dishes: ["Yellow Dal", "Dal Tadka", "Dal Fry"] },
    { title: "Rice", dishes: ["Light Pulao", "Jeera Rice", "Biryani Rice"] },
    {
      title: "Roti",
      dishes: ["Fulka Roti", "Masala Puri", "Palak Puri", "Ajwain Puri"],
    },
    {
      title: "Sweets & Desserts",
      dishes: [
        "Rasgulla",
        "Cham Cham",
        "Gulab Jamun",
        "Moong Dal Halwa",
        "Kala Jaam",
        "Ice Cream",
      ],
    },
    {
      title: "Salad & Other",
      dishes: ["Green Salad", "Aachar", "Papad", "20L Mineral Water Can"],
    },
  ],
  standard: [
    {
      title: "Soup / Shake",
      dishes: [
        "Cream of Tomato",
        "Veg Noodles Soup",
        "Aam Panna",
        "Mango Shake",
      ],
    },
    {
      title: "Starters",
      dishes: [
        "Cheese Ball",
        "Crispy Veg",
        "Cheese Cigar Roll",
        "Hara Bhara Kebab",
        "Methi Corn Kebab",
      ],
    },
    {
      title: "Chat",
      dishes: [
        "Corn Chat",
        "Paan Patta Chat",
        "Aloo Tikki",
        "Ragda Petis",
        "Dahi Bhalla",
        "Pani Puri",
        "Bhel",
      ],
    },
    {
      title: "South Indian",
      dishes: [
        "Paneer Chilla",
        "Moong Dal Chilla",
        "Masala Dosa",
        "Cheese Dosa",
      ],
    },
    {
      title: "Chinese",
      dishes: ["Veg Hakka Noodles", "Gobi Manchurian", "Veg Fried Rice"],
    },
    {
      title: "Main Gravy",
      dishes: [
        "Paneer Do Pyaza",
        "Kasturi Paneer",
        "Paneer Pasanda",
        "Methi Mutter Malai",
      ],
    },
    { title: "Dry Veg", dishes: ["Tawa Veg"] },
    { title: "Dal", dishes: ["Dal Tadka", "Dal Makhni"] },
    {
      title: "Rice",
      dishes: ["Matar Pulao", "Kashmiri Pulao", "Veg Biryani", "Jeera Rice"],
    },
    {
      title: "Roti Ki Tokri",
      dishes: [
        "Butter Naan",
        "Tandoori Roti",
        "Rumali Roti",
        "Palak Puri",
        "Sadhi Puri",
        "Fulka Roti",
      ],
    },
    {
      title: "Sweets & Desserts",
      dishes: [
        "Kesar Rasmalai",
        "Angur Rasmalai",
        "Maal Puha Rabdi",
        "Rabdi Jalebi",
        "Hot Gulabjamun",
        "Halwa",
        "3-Flavor Ice Cream",
      ],
    },
    {
      title: "Namkeen, Salad & Other",
      dishes: [
        "Batata Wada",
        "Mini Kachori",
        "Aloo Cutlet",
        "Green Salad",
        "Sprouted Salad",
        "Aachar, Papad & Water Can",
      ],
    },
  ],
  platinum: [
    {
      title: "Soup & Shakes",
      dishes: [
        "Lemon Coriander Soup",
        "Cream of Tomato Soup",
        "Hot & Sour Soup",
        "Aam Panna",
        "Mango Shake",
        "Pineapple Juice",
        "Watermelon Juice",
      ],
    },
    {
      title: "Starters",
      dishes: [
        "Tandoori Platter",
        "Paneer Shashlik",
        "Chilli Paneer",
        "Spring Roll",
        "Veg Lollipop",
        "Cheese Ball",
        "Crispy Veg",
        "Harabhara Kebab",
      ],
    },
    {
      title: "Chat",
      dishes: [
        "Paan Ki Chat",
        "Corn Chat",
        "Raj Kachori",
        "Papdi / Katori Chat",
        "Chole Aloo Tikki",
        "Ragda Chat",
        "Rajbhog Dahi Bhalla",
        "Pani Puri / Bhel",
      ],
    },
    {
      title: "Chinese",
      dishes: [
        "Hakka Noodles",
        "Crispy Veg",
        "Triple Fried Rice",
        "Gobi Schezwan Manchurian",
        "Paneer Schezwan Manchurian",
      ],
    },
    { title: "Italian", dishes: ["Red Sauce Pasta", "White Sauce Pasta", "Garlic Bread"] },
    {
      title: "Main Gravy",
      dishes: [
        "Kalyani Paneer Roll",
        "Kadhai Paneer",
        "Paneer Tikka Masala Live",
        "Veg Shyam Savera",
        "Malai Kofta",
        "Methi Mutter Malai",
        "Veg Deewani Handi",
        "Mix Veg",
        "Masala Baigan",
      ],
    },
    {
      title: "Dry Veg",
      dishes: ["Tawa Veg", "Green Veg", "Makke ki Roti & Sarson ka Saag"],
    },
    {
      title: "South Indian",
      dishes: ["Hyderabadi Dosa", "Cheese Dosa", "Masala Dosa"],
    },
    { title: "Dal", dishes: ["Dal Makhani", "Dal Tadka / Fry"] },
    {
      title: "Rice",
      dishes: [
        "Veg Biryani",
        "Mutter Pulao",
        "Kashmiri Pulao",
        "Jeera Rice",
        "Garlic Rice",
        "Dry Fruit Rice",
      ],
    },
    {
      title: "Roti Ki Tokri",
      dishes: [
        "Garlic Butter Naan",
        "Naan Kulcha",
        "Tandoori Roti",
        "Rumali Roti",
        "Masala Puri",
        "Ajwain Puri",
        "Palak Puri",
        "Fulka Roti",
        "Methi Paratha",
        "Trikoni Paratha",
      ],
    },
    { title: "Chalbeli", dishes: ["Pop Corn", "Sugar Candy"] },
    {
      title: "Sweets & Desserts",
      dishes: [
        "Maal Puha Rabdi",
        "Rabdi Jalebi",
        "Shahi Rasmalai",
        "Hot Kalakand",
        "Tawa Sizzler Mithai",
        "Mango Rasmalai",
        "Bengali Sweets",
        "Hot Gulabjamun",
        "Halwa",
        "Pista / Butterscotch Ice Cream",
        "Kesar Kulfi",
        "Live Coffee",
      ],
    },
    {
      title: "Namkeen",
      dishes: ["Aloo Katlet", "Batata Wada", "Mini Kachori"],
    },
    {
      title: "Salad & Other",
      dishes: [
        "Green Salad",
        "Sprouted Salad",
        "Russian Salad",
        "Broccoli Salad",
        "Italian Salad",
        "200ml Water Bottles",
        "20L Water Can",
        "Aachar & Papad",
      ],
    },
  ],
};
