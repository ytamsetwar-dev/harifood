"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Check,
  FileDown,
  Globe,
  MapPin,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  BOX_PACKED_TRAYS,
  BRAND_INFO,
  CATERING_PACKAGES,
  DELIVERY_ZONES,
  SHORT_MENU_OPTIONS,
  SHORT_MENU_SLABS,
  SNACKS_COMBO_OPTIONS,
  SNACKS_TIERS,
} from "@/data/menuData";
import { CATERING_CUSTOM_MENUS } from "@/data/cateringCustomMenu";
import { useStore } from "@/context/StoreContext";
import { dispatchWhatsAppLead, formatINR } from "@/lib/whatsapp";
import { generateCateringProposalPDF } from "@/lib/pdfProposal";

type BotLang = "en" | "hi" | "mr";
type ServiceKind = "banquet" | "short" | "snacks" | "trays";
type StepKey =
  | "language"
  | "service"
  | "tier_or_slab"
  | "count_or_combo"
  | "details"
  | "quote";

interface CopyPack {
  assistantName: string;
  tagline: string;
  chooseLangPrompt: string;
  chooseServicePrompt: string;
  services: Record<ServiceKind, { title: string; sub: string }>;
  askBanquetTier: string;
  askBanquetCount: string;
  askShortSlab: string;
  askShortCombo: string;
  askSnacksSlab: string;
  askSnacksGuestsAndCombo: string;
  askTrayType: string;
  askTrayQty: string;
  askVenueDetails: string;
  areaLabel: string;
  namePlaceholder: string;
  dateLabel: string;
  generateQuoteBtn: string;
  quoteHeader: string;
  estimatedTotalLabel: string;
  bufferNote: string;
  waterNote: string;
  sendToOwnerBtn: string;
  downloadPdfBtn: string;
  startOverBtn: string;
  backBtn: string;
  guestsWord: string;
  traysWord: string;
  perUnitWord: string;
}

const I18N: Record<BotLang, CopyPack> = {
  en: {
    assistantName: "Hari Om Catering Assistant",
    tagline: "Step-by-step instant quote • English / हिंदी / मराठी",
    chooseLangPrompt:
      "Namaste! Welcome to Hari Om Caterers (Hari Food Hospitality) - Nagpur. Which language would you prefer to chat in?",
    chooseServicePrompt:
      "Great! What type of pure-veg catering service are you planning?",
    services: {
      banquet: {
        title: "Wedding & Grand Banquet",
        sub: "500–1,500+ Plates • Basic, Standard & Platinum",
      },
      short: {
        title: "Short Party Combos",
        sub: "15–100 Guests • ₹10,000 – ₹28,000 (10 Options)",
      },
      snacks: {
        title: "Snacks & Hi-Tea Catering",
        sub: "25–200 Guests • ₹200–₹250/pax + Free Water",
      },
      trays: {
        title: "Executive Box Veg Trays",
        sub: "9 Sealed Box Trays • ₹120 – ₹360 / Tray",
      },
    },
    askBanquetTier: "Which royal banquet package fits your celebration?",
    askBanquetCount: "How many total plates / guests are expected?",
    askShortSlab: "Select your guest slab for fixed Short Party pricing:",
    askShortCombo: "Pick 1 curated Short Menu combination (out of 10):",
    askSnacksSlab: "Select your Snacks guest range:",
    askSnacksGuestsAndCombo:
      "Pick exact guests and any 1 of our 5 hot Snacks combos:",
    askTrayType: "Choose your Box-Packed Executive Veg Tray variant:",
    askTrayQty: "How many Box Trays do you need?",
    askVenueDetails:
      "Almost done! Select Nagpur area & optional date/name for your final quote:",
    areaLabel: "Event Area in Nagpur",
    namePlaceholder: "Your Name (optional)",
    dateLabel: "Event Date (optional)",
    generateQuoteBtn: "Generate Instant Quote →",
    quoteHeader: "Official Estimated Quote",
    estimatedTotalLabel: "Estimated Total",
    bufferNote: "+10% Complimentary Extra Food Buffer Included",
    waterNote: "Complimentary Mineral Water Bottles Included",
    sendToOwnerBtn: "Send Quote Directly to Owner (Nikhil Sir) →",
    downloadPdfBtn: "Download PDF Proposal",
    startOverBtn: "New Quote",
    backBtn: "Back",
    guestsWord: "Guests",
    traysWord: "Trays",
    perUnitWord: "approx/plate",
  },
  hi: {
    assistantName: "हरि ओम कैटरिंग असिस्टेंट",
    tagline: "आसान स्टेप-बाय-स्टेप कोटेशन • हिंदी",
    chooseLangPrompt:
      "नमस्ते! हरि ओम कैटरर्स (Hari Food Hospitality) - नागपुर में आपका स्वागत है। कृपया अपनी पसंदीदा भाषा चुनें:",
    chooseServicePrompt:
      "बढ़िया! आप किस तरह के शुभ अवसर या पार्टी के लिए कैटरिंग चाहते हैं?",
    services: {
      banquet: {
        title: "शादी / ग्रैंड रिसेप्शन (बैंक्वेट)",
        sub: "500–1,500+ प्लेट्स • बेसिक, स्टैंडर्ड और प्लैटिनम",
      },
      short: {
        title: "शॉर्ट पार्टी मेनू (फिक्स्ड कॉम्बो)",
        sub: "15–100 मेहमान • ₹10,000 – ₹28,000 (10 विकल्प)",
      },
      snacks: {
        title: "स्नैक्स और हाई-टी कैटरिंग",
        sub: "25–200 लोग • ₹200–₹250 प्रति व्यक्ति + फ्री पानी",
      },
      trays: {
        title: "बॉक्स-पैक वेज ट्रे (मीटिंग/पूजा)",
        sub: "9 स्पेशल ट्रे विकल्प • ₹120 – ₹360 प्रति ट्रे",
      },
    },
    askBanquetTier: "कृपया अपना रॉयल बैंक्वेट पैकेज चुनें:",
    askBanquetCount: "अनुमानित कितने मेहमान (प्लेट्स) रहेंगे?",
    askShortSlab: "मेहमानों की संख्या चुनें (फिक्स्ड पैकेज रेट):",
    askShortCombo: "नीचे दिए 10 मेनू कॉम्बो में से कोई 1 चुनें:",
    askSnacksSlab: "स्नैक्स के लिए मेहमानों का स्लैब चुनें:",
    askSnacksGuestsAndCombo:
      "मेहमानों की संख्या और 5 में से 1 स्नैक्स कॉम्बो चुनें:",
    askTrayType: "नीचे से अपना पसंदीदा बॉक्स वेज ट्रे चुनें:",
    askTrayQty: "आपको लगभग कितनी ट्रे चाहिए?",
    askVenueDetails:
      "बस हो गया! नागपुर का एरिया चुनें (नाम व तारीख वैकल्पिक है):",
    areaLabel: "नागपुर में लोकेशन",
    namePlaceholder: "आपका नाम (वैकल्पिक)",
    dateLabel: "कार्यक्रम की तारीख (वैकल्पिक)",
    generateQuoteBtn: "कोटेशन तैयार करें →",
    quoteHeader: "आपका अनुमानित कोटेशन तैयार है",
    estimatedTotalLabel: "कुल अनुमानित राशि",
    bufferNote: "+10% अतिरिक्त भोजन बफर बिल्कुल मुफ्त शामिल",
    waterNote: "मिनरल वाटर बोतल कॉम्प्लिमेंट्री (मुफ्त) शामिल",
    sendToOwnerBtn: "मालिक (निखिल सर) को सीधे WhatsApp भेजें →",
    downloadPdfBtn: "PDF कोटेशन डाउनलोड करें",
    startOverBtn: "नया कोटेशन",
    backBtn: "पीछे जाएं",
    guestsWord: "मेहमान",
    traysWord: "ट्रे",
    perUnitWord: "प्रति प्लेट",
  },
  mr: {
    assistantName: "हरी ओम केटरिंग असिस्टंट",
    tagline: "सोपे स्टेप-बाय-स्टेप कोटेशन • मराठी",
    chooseLangPrompt:
      "नमस्कार! हरी ओम केटरर्स (Hari Food Hospitality) - नागपूर मध्ये आपले स्वागत आहे. बोलण्यासाठी तुमची भाषा निवडा:",
    chooseServicePrompt:
      "छान! तुम्हाला कोणत्या कार्यक्रमासाठी शुद्ध शाकाहारी केटरिंग हवे आहे?",
    services: {
      banquet: {
        title: "लग्न / रिसेप्शन सोहळा (ग्रँड)",
        sub: "500–1,500+ प्लेट्स • बेसिक, स्टँडर्ड आणि प्लॅटिनम",
      },
      short: {
        title: "शॉर्ट पार्टी मेनू (फिक्स्ड कॉम्बो)",
        sub: "15–100 पाहुणे • ₹10,000 – ₹28,000 (10 पर्याय)",
      },
      snacks: {
        title: "स्नॅक्स आणि हाय-टी केटरिंग",
        sub: "25–200 पाहुणे • ₹200–₹250 प्रति व्यक्ती + पाणी मोफत",
      },
      trays: {
        title: "बॉक्स-पॅक व्हेज ट्रे (ऑफिस/पूजा)",
        sub: "9 सीलबंद ट्रे प्रकार • ₹120 – ₹360 प्रति ट्रे",
      },
    },
    askBanquetTier: "कृपया तुम्हाला हवा असलेला बँक्वेट पॅकेज निवडा:",
    askBanquetCount: "अंदाजे किती पाहुणे (प्लेट्स) असतील?",
    askShortSlab: "पाहुण्यांची संख्या निवडा (फिक्स्ड रेट):",
    askShortCombo: "खालील 10 कॉम्बो पैकी कोणताही 1 मेनू निवडा:",
    askSnacksSlab: "स्नॅक्ससाठी पाहुण्यांचा गट निवडा:",
    askSnacksGuestsAndCombo:
      "पाहुण्यांची संख्या आणि 5 पैकी 1 स्नॅक्स कॉम्बो निवडा:",
    askTrayType: "खालीलपैकी तुम्हाला हवा असलेला बॉक्स व्हेज ट्रे निवडा:",
    askTrayQty: "तुम्हाला अंदाजे किती ट्रे हवे आहेत?",
    askVenueDetails:
      "जवळपास पूर्ण झाले! नागपूरमधील एरिया निवडा (नाव व तारीख ऐच्छिक):",
    areaLabel: "नागपूरमधील ठिकाण",
    namePlaceholder: "तुमचे नाव (ऐच्छिक)",
    dateLabel: "कार्यक्रमाची तारीख (ऐच्छिक)",
    generateQuoteBtn: "कोटेशन तयार करा →",
    quoteHeader: "तुमचे अंदाजित कोटेशन तयार आहे",
    estimatedTotalLabel: "एकूण अंदाजित खर्च",
    bufferNote: "+10% अतिरिक्त जेवण बफर पूर्णपणे मोफत",
    waterNote: "मिनरल वॉटर बॉटल मोफत (Complimentary) समाविष्ट",
    sendToOwnerBtn: "मालकांना (निखिल सर) थेट WhatsApp पाठवा →",
    downloadPdfBtn: "PDF कोटेशन डाउनलोड करा",
    startOverBtn: "नवीन कोटेशन",
    backBtn: "मागे जा",
    guestsWord: "पाहुणे",
    traysWord: "ट्रे",
    perUnitWord: "प्रति प्लेट",
  },
};

function calcBanquetTotal(
  tierId: "basic" | "standard" | "platinum",
  plates: number
): number {
  const pkg = CATERING_PACKAGES.find((p) => p.id === tierId);
  if (!pkg) return plates * 300;
  if (plates === 500) return pkg.prices[500];
  if (plates === 700) return pkg.prices[700];
  if (plates === 1000) return pkg.prices[1000];
  if (plates < 500) return Math.round(plates * (pkg.prices[500] / 500) * 1.06);
  if (plates < 700) {
    const t = (plates - 500) / 200;
    return Math.round(pkg.prices[500] + t * (pkg.prices[700] - pkg.prices[500]));
  }
  if (plates < 1000) {
    const t = (plates - 700) / 300;
    return Math.round(pkg.prices[700] + t * (pkg.prices[1000] - pkg.prices[700]));
  }
  return Math.round(plates * (pkg.prices[1000] / 1000));
}

export function Royal3DWaiterAvatar({ size = 56 }: { size?: number }) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="animate-waiter-float drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
      aria-hidden
    >
      <defs>
        <radialGradient id={`skin-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F3C8A0" />
          <stop offset="65%" stopColor="#D99C6B" />
          <stop offset="100%" stopColor="#9E6238" />
        </radialGradient>
        <linearGradient id={`turban-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8E3B0" />
          <stop offset="48%" stopColor="#C9A050" />
          <stop offset="100%" stopColor="#7B4C18" />
        </linearGradient>
        <linearGradient id={`coat-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5A1C12" />
          <stop offset="60%" stopColor="#2B0B07" />
          <stop offset="100%" stopColor="#140604" />
        </linearGradient>
        <radialGradient id={`cloche-${uid}`} cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="45%" stopColor="#E5C585" />
          <stop offset="100%" stopColor="#8E6322" />
        </radialGradient>
      </defs>

      {/* Subtle Ground Cast */}
      <ellipse cx="42" cy="78" rx="22" ry="4" fill="#000" fillOpacity="0.32" />

      {/* Royal Achkan Coat Torso */}
      <path
        d="M21 75 C21 56 63 56 63 75 Z"
        fill={`url(#coat-${uid})`}
        stroke="#C9A050"
        strokeWidth="1.4"
      />
      {/* Shirt Collar + Satin Gold Bow Tie */}
      <polygon points="36,56 42,67 48,56" fill="#FAF8F4" />
      <polygon points="36,56 42,59 48,56 42,61" fill="#C9A050" />
      <circle cx="42" cy="58.5" r="2.2" fill="#8C2618" />

      {/* Head with 3D Spherical Shading */}
      <circle
        cx="42"
        cy="39"
        r="14.5"
        fill={`url(#skin-${uid})`}
        stroke="#7B4C18"
        strokeWidth="0.6"
      />

      {/* Smiling Eyes & Welcoming Expression */}
      <circle cx="37" cy="39" r="1.8" fill="#1F120D" />
      <circle cx="47" cy="39" r="1.8" fill="#1F120D" />
      <circle cx="37.6" cy="38.3" r="0.6" fill="#FFF" />
      <circle cx="47.6" cy="38.3" r="0.6" fill="#FFF" />
      {/* Warm Smile & Royal Mustache Accent */}
      <path
        d="M36 45 Q42 49.5 48 45"
        stroke="#4A2115"
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />

      {/* Layered Royal Golden Turban (Pagdi) + Emerald Crest */}
      <path
        d="M25 32 C25 18 59 18 59 32 C52 29 32 29 25 32 Z"
        fill={`url(#turban-${uid})`}
        stroke="#FFF0C4"
        strokeWidth="1"
      />
      <path
        d="M27 29 Q42 23 57 29"
        stroke="#7B4C18"
        strokeWidth="1.2"
        fill="none"
      />
      <circle
        cx="42"
        cy="20"
        r="3.2"
        fill="#10B981"
        stroke="#FFF5D6"
        strokeWidth="1.1"
      />

      {/* Animated Hand Holding Gleaming 3D Golden Serving Cloche */}
      <g className="animate-waiter-platter">
        {/* White Gloved Hand */}
        <circle cx="63" cy="60" r="4.3" fill="#FAF8F4" stroke="#C9A050" strokeWidth="1" />
        {/* Cloche Platter Base */}
        <ellipse
          cx="65"
          cy="55"
          rx="14"
          ry="3.2"
          fill="#FFF3CF"
          stroke="#9A6E29"
          strokeWidth="1"
        />
        {/* 3D Golden Dome */}
        <path
          d="M53 54 C53 41 77 41 77 54 Z"
          fill={`url(#cloche-${uid})`}
          stroke="#FFF2C6"
          strokeWidth="0.9"
        />
        {/* Top Handle Knob & Sparkle */}
        <circle cx="65" cy="41.5" r="2.3" fill="#FFF7DC" stroke="#8E6322" strokeWidth="0.8" />
        <path d="M74 37 L75.5 33 L77 37 L81 38.5 L77 40 L75.5 44 L74 40 L70 38.5 Z" fill="#FFE79E" />
      </g>
    </svg>
  );
}

export function WaiterBotDrawer() {
  const {
    waiterBotOpen,
    setWaiterBotOpen,
    selectedZone,
    showToast,
    totalItems,
  } = useStore();

  const [lang, setLang] = useState<BotLang>("en");
  const [step, setStep] = useState<StepKey>("language");

  // Guided Selections
  const [service, setService] = useState<ServiceKind>("banquet");
  const [banquetTier, setBanquetTier] = useState<
    "basic" | "standard" | "platinum"
  >("standard");
  const [banquetPlates, setBanquetPlates] = useState<number>(500);

  const [shortSlabId, setShortSlabId] = useState<string>(SHORT_MENU_SLABS[1].id);
  const [shortComboNum, setShortComboNum] = useState<number>(1);

  const [snacksTierId, setSnacksTierId] = useState<string>(SNACKS_TIERS[0].id);
  const [snacksGuests, setSnacksGuests] = useState<number>(40);
  const [snacksComboNum, setSnacksComboNum] = useState<number>(1);

  const [trayId, setTrayId] = useState<string>(BOX_PACKED_TRAYS[0].id);
  const [trayQty, setTrayQty] = useState<number>(25);

  const [hostArea, setHostArea] = useState<string>(selectedZone);
  const [hostName, setHostName] = useState<string>("");
  const [eventDate, setEventDate] = useState<string>("");
  const [pdfBusy, setPdfBusy] = useState<boolean>(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHostArea(selectedZone);
  }, [selectedZone]);

  useEffect(() => {
    if (waiterBotOpen) {
      setTimeout(() => {
        scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  }, [step, waiterBotOpen]);

  const t = I18N[lang];

  const handleRestart = () => {
    setStep("language");
  };

  const handleBack = () => {
    if (step === "service") setStep("language");
    else if (step === "tier_or_slab") setStep("service");
    else if (step === "count_or_combo") setStep("tier_or_slab");
    else if (step === "details") setStep("count_or_combo");
    else if (step === "quote") setStep("details");
  };

  // Resolve active quote summary cleanly
  const quoteSummary = useMemo(() => {
    if (service === "banquet") {
      const pkg =
        CATERING_PACKAGES.find((p) => p.id === banquetTier) ??
        CATERING_PACKAGES[1];
      const total = calcBanquetTotal(banquetTier, banquetPlates);
      return {
        title: `${pkg.name} (${banquetPlates} ${t.guestsWord})`,
        detailLine: `${pkg.categories.length} Full Courses • Pure Veg`,
        quantityText: `${banquetPlates} Plates (~${formatINR(Math.round(total / banquetPlates))} ${t.perUnitWord})`,
        total,
        bonusText: banquetPlates >= 500 ? t.bufferNote : "",
        leadType: "catering" as const,
      };
    }
    if (service === "short") {
      const slab =
        SHORT_MENU_SLABS.find((s) => s.id === shortSlabId) ??
        SHORT_MENU_SLABS[0];
      const combo =
        SHORT_MENU_OPTIONS.find((o) => o.number === shortComboNum) ??
        SHORT_MENU_OPTIONS[0];
      return {
        title: `Short Menu #${combo.number} — ${combo.title}`,
        detailLine: combo.items,
        quantityText: `${slab.personsLabel}`,
        total: slab.price,
        bonusText: "",
        leadType: "catering" as const,
      };
    }
    if (service === "snacks") {
      const sTier =
        SNACKS_TIERS.find((x) => x.id === snacksTierId) ?? SNACKS_TIERS[0];
      const combo =
        SNACKS_COMBO_OPTIONS.find((c) => c.number === snacksComboNum) ??
        SNACKS_COMBO_OPTIONS[0];
      const total = snacksGuests * sTier.ratePerPerson;
      return {
        title: `Snacks Combo #${combo.number} — ${combo.title}`,
        detailLine: combo.items,
        quantityText: `${snacksGuests} ${t.guestsWord} × ₹${sTier.ratePerPerson}`,
        total,
        bonusText: t.waterNote,
        leadType: "catering" as const,
      };
    }
    const tray =
      BOX_PACKED_TRAYS.find((x) => x.id === trayId) ?? BOX_PACKED_TRAYS[0];
    const total = tray.price * trayQty;
    return {
      title: tray.name,
      detailLine: tray.items,
      quantityText: `${trayQty} ${t.traysWord} × ₹${tray.price}/-`,
      total,
      bonusText: "",
      leadType: "bulk_box" as const,
    };
  }, [
    service,
    banquetTier,
    banquetPlates,
    shortSlabId,
    shortComboNum,
    snacksTierId,
    snacksGuests,
    snacksComboNum,
    trayId,
    trayQty,
    t,
  ]);

  const handleSendQuoteToOwner = () => {
    const langName =
      lang === "hi" ? "Hindi" : lang === "mr" ? "Marathi" : "English";
    void dispatchWhatsAppLead({
      leadType: quoteSummary.leadType,
      customerName: hostName.trim() || undefined,
      zone: hostArea,
      estimatedValue: quoteSummary.total,
      details: `[Assistant Quote • ${langName}] ${quoteSummary.title} • ${quoteSummary.quantityText}`,
      source: "guided_catering_assistant_bot",
      message: `Namaste *${BRAND_INFO.cateringBrandName}* (${BRAND_INFO.name}) / Nikhil Sir! 🙏\nQuote generated via *${t.assistantName}* (${langName}):\n• *Service:* ${quoteSummary.title}\n• *Quantity / Rate:* ${quoteSummary.quantityText}\n• *Items:* ${quoteSummary.detailLine}\n• *Estimated Total:* *${formatINR(quoteSummary.total)}/-*${quoteSummary.bonusText ? `\n• *Included:* ${quoteSummary.bonusText}` : ""}\n• *Area:* ${hostArea}, Nagpur${eventDate ? `\n• *Event Date:* ${eventDate}` : ""}${hostName.trim() ? `\n• *Name:* ${hostName.trim()}` : ""}\n\nPlease confirm availability & final booking steps.`,
    });
  };

  const handleDownloadAssistantPdf = async () => {
    if (service !== "banquet") return;
    setPdfBusy(true);
    try {
      const pkg =
        CATERING_PACKAGES.find((p) => p.id === banquetTier) ??
        CATERING_PACKAGES[1];
      await generateCateringProposalPDF({
        customerName: hostName.trim() || "Valued Guest",
        eventType: "Catering Event",
        eventDate: eventDate || "To be finalized",
        venueArea: `${hostArea}, Nagpur`,
        tierLabel: pkg.name,
        plates: banquetPlates,
        estimatedBudget: quoteSummary.total,
        availabilityLabel: "Assistant Quote",
        selectedCategories: CATERING_CUSTOM_MENUS[banquetTier],
      });
      showToast("PDF Quotation downloaded!");
    } finally {
      setPdfBusy(false);
    }
  };

  const stepIndex =
    step === "language"
      ? 1
      : step === "service"
        ? 2
        : step === "tier_or_slab"
          ? 3
          : step === "count_or_combo"
            ? 4
            : step === "details"
              ? 5
              : 6;

  return (
    <>
      {/* Eye-Catching Animated 3D Royal Waiter Assistant Launcher (Desktop & Mobile!) */}
      {!waiterBotOpen && (
        <button
          type="button"
          onClick={() => setWaiterBotOpen(true)}
          aria-label="Open Animated 3D Catering Assistant"
          className={`group fixed right-3 z-40 flex items-center gap-2.5 rounded-full border-2 border-[#FFF0C4]/80 bg-gradient-to-r from-[#210D08] via-[#150805] to-[#26100A] py-1.5 pl-1.5 pr-4 shadow-[0_14px_40px_rgba(214,176,106,0.42)] transition-transform duration-300 hover:scale-105 md:bottom-6 md:right-6 ${
            totalItems > 0 ? "bottom-[130px]" : "bottom-[74px]"
          }`}
        >
          {/* Glowing Golden Halo + Animated 3D Waiter Character */}
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#3E180F] to-[#170805] border border-[#E5C585]/70 sm:h-14 sm:w-14">
            <span
              aria-hidden
              className="animate-waiter-halo pointer-events-none absolute inset-0 rounded-full border-2 border-[#E5C585]"
            />
            <Royal3DWaiterAvatar size={52} />
          </span>

          {/* Crisp High-Contrast Speech Tag (Visible on Light & Dark Backgrounds) */}
          <div className="text-left">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              EN • हिं • म Quote
            </span>
            <span className="mt-0.5 block font-serif text-sm font-bold text-[#FFE8B3] sm:text-base">
              Ask Royal Waiter →
            </span>
          </div>
        </button>
      )}

      <AnimatePresence>
        {waiterBotOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-end bg-black/65 sm:p-5 backdrop-blur-sm"
            onClick={() => setWaiterBotOpen(false)}
          >
            <motion.div
              initial={{ y: 36, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 36, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#C9A050]/40 bg-[#151210] shadow-2xl sm:h-[620px] sm:max-w-md sm:rounded-3xl"
            >
              {/* Header Bar with 3D Waiter Avatar, Language Switcher & Reset */}
              <div className="flex shrink-0 items-center justify-between border-b border-[#C9A050]/20 bg-[#0C0A09] px-4 py-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#2A110B] border border-[#C9A050]/45">
                    <Royal3DWaiterAvatar size={36} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-bold text-[#FAF8F4] truncate">
                      {t.assistantName}
                    </h3>
                    <p className="text-[10.5px] text-emerald-400 truncate">
                      {t.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="inline-flex rounded-full border border-white/15 bg-[#190D09] p-0.5 text-[10px] font-bold">
                    {(
                      [
                        { id: "en", label: "EN" },
                        { id: "hi", label: "हिं" },
                        { id: "mr", label: "म" },
                      ] as const
                    ).map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setLang(l.id)}
                        className={`rounded-full px-2 py-0.5 transition ${
                          lang === l.id
                            ? "bg-[#C9A050] text-[#0C0A09]"
                            : "text-[#FAF8F4]/65 hover:text-[#FAF8F4]"
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>

                  {step !== "language" && (
                    <button
                      type="button"
                      onClick={handleRestart}
                      title={t.startOverBtn}
                      className="rounded-full border border-white/15 p-1.5 text-[#FAF8F4]/70 hover:border-[#C9A050] hover:text-[#E5C585]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setWaiterBotOpen(false)}
                    aria-label="Close Assistant"
                    className="rounded-full border border-white/15 p-1.5 text-[#FAF8F4]/70 hover:border-[#C9A050]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Clean Step Progress Bar */}
              <div className="h-1 w-full bg-white/5 shrink-0">
                <div
                  style={{ width: `${(stepIndex / 6) * 100}%` }}
                  className="h-full bg-gradient-to-r from-[#C9A050] to-emerald-400 transition-all duration-300"
                />
              </div>

              {/* Interactive Conversational Body */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                {/* History / Selected Choices Breadcrumb Pills */}
                {step !== "language" && (
                  <div className="flex flex-wrap gap-1.5 pb-1">
                    <span className="rounded-full border border-[#C9A050]/35 bg-[#1C1815] px-2.5 py-0.5 text-[10px] font-semibold text-[#E5C585]">
                      {lang === "hi"
                        ? "हिंदी"
                        : lang === "mr"
                          ? "मराठी"
                          : "English"}
                    </span>
                    {stepIndex >= 3 && (
                      <span className="rounded-full border border-[#C9A050]/35 bg-[#1C1815] px-2.5 py-0.5 text-[10px] font-semibold text-[#FAF8F4]/85">
                        {t.services[service].title}
                      </span>
                    )}
                    {stepIndex >= 4 && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-950/40 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                        {service === "banquet"
                          ? CATERING_PACKAGES.find((p) => p.id === banquetTier)
                              ?.name
                          : service === "short"
                            ? SHORT_MENU_SLABS.find((s) => s.id === shortSlabId)
                                ?.personsLabel
                            : service === "snacks"
                              ? SNACKS_TIERS.find((x) => x.id === snacksTierId)
                                  ?.peopleLabel
                              : BOX_PACKED_TRAYS.find((x) => x.id === trayId)
                                  ?.name}
                      </span>
                    )}
                  </div>
                )}

                {/* STEP 1: LANGUAGE CHOICE */}
                {step === "language" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl rounded-tl-sm border border-[#C9A050]/25 bg-[#1C1815] p-4 text-xs leading-relaxed text-[#FAF8F4]">
                      <div className="mb-1.5 inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#C9A050]">
                        <Globe className="h-3.5 w-3.5" />
                        Language • भाषा निवडा
                      </div>
                      <p>{t.chooseLangPrompt}</p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          id: "en" as const,
                          title: "English",
                          sub: "Continue quote assistant in English",
                        },
                        {
                          id: "hi" as const,
                          title: "हिंदी (Hindi)",
                          sub: "हिंदी में बात करें और कोटेशन पाएं",
                        },
                        {
                          id: "mr" as const,
                          title: "मराठी (Marathi)",
                          sub: "मराठीमध्ये संवाद साधा आणि कोटेशन मिळवा",
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setLang(opt.id);
                            setStep("service");
                          }}
                          className="flex w-full items-center justify-between rounded-2xl border border-[#C9A050]/35 bg-[#0C0A09] p-4 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#FAF8F4]">
                              {opt.title}
                            </p>
                            <p className="text-[11px] text-[#E5C585]/80">
                              {opt.sub}
                            </p>
                          </div>
                          <Sparkles className="h-4 w-4 text-[#C9A050]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: SERVICE SELECTION */}
                {step === "service" && (
                  <div className="space-y-3.5">
                    <div className="rounded-2xl rounded-tl-sm border border-[#C9A050]/25 bg-[#1C1815] p-4 text-xs leading-relaxed text-[#FAF8F4]">
                      {t.chooseServicePrompt}
                    </div>

                    <div className="space-y-2">
                      {(
                        ["banquet", "short", "snacks", "trays"] as const
                      ).map((kind) => (
                        <button
                          key={kind}
                          type="button"
                          onClick={() => {
                            setService(kind);
                            setStep("tier_or_slab");
                          }}
                          className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#0C0A09] p-3.5 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                        >
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-[#FAF8F4]">
                              {t.services[kind].title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#E5C585]/80">
                              {t.services[kind].sub}
                            </p>
                          </div>
                          <Check className="h-4 w-4 text-[#C9A050]/60" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3: PACKAGE TIER / GUEST SLAB / TRAY TYPE */}
                {step === "tier_or_slab" && (
                  <div className="space-y-3.5">
                    <div className="rounded-2xl rounded-tl-sm border border-[#C9A050]/25 bg-[#1C1815] p-4 text-xs leading-relaxed text-[#FAF8F4]">
                      {service === "banquet"
                        ? t.askBanquetTier
                        : service === "short"
                          ? t.askShortSlab
                          : service === "snacks"
                            ? t.askSnacksSlab
                            : t.askTrayType}
                    </div>

                    {service === "banquet" && (
                      <div className="space-y-2">
                        {CATERING_PACKAGES.map((pkg) => (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => {
                              setBanquetTier(pkg.id);
                              setStep("count_or_combo");
                            }}
                            className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#0C0A09] p-4 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <div>
                              <span className="text-[10px] font-bold uppercase text-[#C9A050]">
                                {pkg.tierBadge}
                              </span>
                              <p className="text-sm font-bold text-[#FAF8F4]">
                                {pkg.name} ({pkg.categories.length} Courses)
                              </p>
                            </div>
                            <span className="font-display text-base font-bold text-[#E5C585]">
                              {formatINR(pkg.prices[500])}+
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {service === "short" && (
                      <div className="grid grid-cols-1 gap-2">
                        {SHORT_MENU_SLABS.map((slab) => (
                          <button
                            key={slab.id}
                            type="button"
                            onClick={() => {
                              setShortSlabId(slab.id);
                              setStep("count_or_combo");
                            }}
                            className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#0C0A09] p-4 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <span className="text-sm font-bold text-[#FAF8F4]">
                              {slab.personsLabel}
                            </span>
                            <span className="font-display text-lg font-bold text-[#E5C585]">
                              {formatINR(slab.price)}/-
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {service === "snacks" && (
                      <div className="space-y-2.5">
                        {SNACKS_TIERS.map((tier) => (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => {
                              setSnacksTierId(tier.id);
                              setSnacksGuests(
                                tier.id === "snacks-25-50" ? 40 : 100
                              );
                              setStep("count_or_combo");
                            }}
                            className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#0C0A09] p-4 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#FAF8F4]">
                                {tier.peopleLabel}
                              </p>
                              <p className="text-[11px] text-emerald-300">
                                {t.waterNote}
                              </p>
                            </div>
                            <span className="font-display text-xl font-bold text-[#E5C585]">
                              ₹{tier.ratePerPerson}/pax
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {service === "trays" && (
                      <div className="space-y-2">
                        {BOX_PACKED_TRAYS.map((tray) => (
                          <button
                            key={tray.id}
                            type="button"
                            onClick={() => {
                              setTrayId(tray.id);
                              setStep("count_or_combo");
                            }}
                            className="flex w-full items-start justify-between gap-2 rounded-2xl border border-white/15 bg-[#0C0A09] p-3.5 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#FAF8F4]">
                                {tray.name}
                              </p>
                              <p className="mt-0.5 text-[10px] text-[#FAF8F4]/65 line-clamp-2">
                                {tray.items}
                              </p>
                            </div>
                            <span className="font-display text-base font-bold text-[#E5C585] shrink-0">
                              ₹{tray.price}/-
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 4: GUEST / TRAY COUNT OR MENU COMBO PICKER */}
                {step === "count_or_combo" && (
                  <div className="space-y-3.5">
                    <div className="rounded-2xl rounded-tl-sm border border-[#C9A050]/25 bg-[#1C1815] p-4 text-xs leading-relaxed text-[#FAF8F4]">
                      {service === "banquet"
                        ? t.askBanquetCount
                        : service === "short"
                          ? t.askShortCombo
                          : service === "snacks"
                            ? t.askSnacksGuestsAndCombo
                            : t.askTrayQty}
                    </div>

                    {service === "banquet" && (
                      <div className="grid grid-cols-2 gap-2">
                        {[300, 500, 700, 1000, 1200, 1500].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => {
                              setBanquetPlates(num);
                              setStep("details");
                            }}
                            className="rounded-2xl border border-white/15 bg-[#0C0A09] p-3.5 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <span className="block font-display text-lg font-bold text-[#E5C585]">
                              {num} Plates
                            </span>
                            <span className="block text-[10.5px] text-[#FAF8F4]/70">
                              Est. {formatINR(calcBanquetTotal(banquetTier, num))}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {service === "short" && (
                      <div className="space-y-2">
                        {SHORT_MENU_OPTIONS.map((opt) => (
                          <button
                            key={opt.number}
                            type="button"
                            onClick={() => {
                              setShortComboNum(opt.number);
                              setStep("details");
                            }}
                            className="w-full rounded-2xl border border-white/15 bg-[#0C0A09] p-3.5 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <p className="text-xs font-bold text-[#E5C585]">
                              {String(opt.number).padStart(2, "0")}. {opt.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#FAF8F4]/75">
                              {opt.items}
                            </p>
                          </button>
                        ))}
                      </div>
                    )}

                    {service === "snacks" && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-4 gap-1.5">
                          {(snacksTierId === "snacks-25-50"
                            ? [25, 35, 40, 50]
                            : [50, 100, 150, 200]
                          ).map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setSnacksGuests(n)}
                              className={`rounded-xl border py-2 text-xs font-bold transition ${
                                snacksGuests === n
                                  ? "border-[#C9A050] bg-[#C9A050] text-[#0C0A09]"
                                  : "border-white/15 bg-[#0C0A09] text-[#FAF8F4]/75"
                              }`}
                            >
                              {n} Pax
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2">
                          {SNACKS_COMBO_OPTIONS.map((opt) => (
                            <button
                              key={opt.number}
                              type="button"
                              onClick={() => {
                                setSnacksComboNum(opt.number);
                                setStep("details");
                              }}
                              className="w-full rounded-2xl border border-white/15 bg-[#0C0A09] p-3 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                            >
                              <p className="text-xs font-bold text-[#E5C585]">
                                0{opt.number}. {opt.title}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#FAF8F4]/75">
                                {opt.items}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {service === "trays" && (
                      <div className="grid grid-cols-2 gap-2">
                        {[15, 25, 50, 100].map((qty) => (
                          <button
                            key={qty}
                            type="button"
                            onClick={() => {
                              setTrayQty(qty);
                              setStep("details");
                            }}
                            className="rounded-2xl border border-white/15 bg-[#0C0A09] p-4 text-left transition hover:border-[#C9A050] hover:bg-[#1C1815]"
                          >
                            <span className="block font-display text-lg font-bold text-[#E5C585]">
                              {qty} {t.traysWord}
                            </span>
                            <span className="block text-[10.5px] text-[#FAF8F4]/70">
                              Total{" "}
                              {formatINR(
                                (BOX_PACKED_TRAYS.find((x) => x.id === trayId)
                                  ?.price ?? 200) * qty
                              )}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 5: NAGPUR VENUE & OPTIONAL DATE/NAME */}
                {step === "details" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl rounded-tl-sm border border-[#C9A050]/25 bg-[#1C1815] p-4 text-xs leading-relaxed text-[#FAF8F4]">
                      {t.askVenueDetails}
                    </div>

                    <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0C0A09] p-4">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C9A050]">
                          <MapPin className="h-3.5 w-3.5" />
                          {t.areaLabel}
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {DELIVERY_ZONES.slice(0, 6).map((z) => (
                            <button
                              key={z.id}
                              type="button"
                              onClick={() => setHostArea(z.name)}
                              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                                hostArea === z.name
                                  ? "border-[#C9A050] bg-[#C9A050] text-[#0C0A09]"
                                  : "border-white/15 bg-[#151210] text-[#FAF8F4]/75"
                              }`}
                            >
                              {z.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="relative">
                        <User className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#C9A050]/70" />
                        <input
                          type="text"
                          value={hostName}
                          onChange={(e) => setHostName(e.target.value)}
                          placeholder={t.namePlaceholder}
                          className="w-full rounded-xl border border-white/15 bg-[#151210] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] placeholder:text-[#FAF8F4]/40 focus:border-[#C9A050] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[10px] font-semibold text-[#FAF8F4]/60">
                          {t.dateLabel}
                        </label>
                        <div className="relative">
                          <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#C9A050]/70" />
                          <input
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-[#151210] py-2.5 pl-8 pr-3 text-xs text-[#FAF8F4] focus:border-[#C9A050] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep("quote")}
                      className="w-full rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-[#0C0A09] shadow-gold hover:brightness-105"
                    >
                      {t.generateQuoteBtn}
                    </button>
                  </div>
                )}

                {/* STEP 6: GENERATED OFFICIAL QUOTATION & DIRECT OWNER SEND */}
                {step === "quote" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border-2 border-[#C9A050]/65 bg-gradient-to-b from-[#181411] to-[#0C0A09] p-5 space-y-3.5 shadow-gold">
                      <div className="flex items-center justify-between border-b border-[#C9A050]/20 pb-3">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#C9A050]">
                          {t.quoteHeader}
                        </span>
                        <span className="rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-400/35">
                          100% Pure Veg
                        </span>
                      </div>

                      <div>
                        <h4 className="font-serif text-lg font-bold text-[#FAF8F4]">
                          {quoteSummary.title}
                        </h4>
                        <p className="mt-1 text-xs leading-snug text-[#FAF8F4]/75">
                          {quoteSummary.detailLine}
                        </p>
                      </div>

                      <div className="space-y-1.5 border-y border-white/10 py-3 text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#FAF8F4]/60">Rate / Qty</span>
                          <span className="font-semibold text-[#FAF8F4]">
                            {quoteSummary.quantityText}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#FAF8F4]/60">Venue Area</span>
                          <span className="font-semibold text-[#FAF8F4]">
                            {hostArea}, Nagpur
                          </span>
                        </div>
                        {eventDate && (
                          <div className="flex justify-between">
                            <span className="text-[#FAF8F4]/60">Date</span>
                            <span className="font-semibold text-[#FAF8F4]">
                              {eventDate}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-semibold text-[#FAF8F4]/70">
                          {t.estimatedTotalLabel}
                        </span>
                        <span className="font-display text-3xl font-bold text-[#E5C585]">
                          {formatINR(quoteSummary.total)}/-
                        </span>
                      </div>

                      {quoteSummary.bonusText && (
                        <div className="rounded-xl border border-emerald-400/30 bg-emerald-950/40 px-3 py-2 text-[11px] font-semibold text-emerald-300">
                          ✓ {quoteSummary.bonusText}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={handleSendQuoteToOwner}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-[#0C0A09] shadow-gold transition hover:brightness-105"
                      >
                        <Send className="h-3.5 w-3.5" />
                        {t.sendToOwnerBtn}
                      </button>

                      {service === "banquet" && (
                        <button
                          type="button"
                          disabled={pdfBusy}
                          onClick={() => void handleDownloadAssistantPdf()}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C9A050]/45 py-2.5 text-xs font-bold text-[#E5C585] hover:bg-[#C9A050]/10 disabled:opacity-50"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                          {pdfBusy ? "..." : t.downloadPdfBtn}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Clean Footer Navigation inside Assistant */}
              {step !== "language" && (
                <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-[#0C0A09] px-4 py-2.5 text-xs">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1 font-semibold text-[#FAF8F4]/70 hover:text-[#E5C585]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {t.backBtn}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="font-semibold text-[#C9A050] hover:underline"
                  >
                    {t.startOverBtn}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
