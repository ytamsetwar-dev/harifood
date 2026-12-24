"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bot,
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
    assistantName: "Hari Catering Assistant",
    tagline: "Step-by-step instant quote • English / हिंदी / मराठी",
    chooseLangPrompt:
      "Namaste! Welcome to Hari Food Caterers, Nagpur. Which language would you prefer to chat in?",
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
    assistantName: "हरि कैटरिंग असिस्टेंट",
    tagline: "आसान स्टेप-बाय-स्टेप कोटेशन • हिंदी",
    chooseLangPrompt:
      "नमस्ते! हरि फूड कैटरर्स (नागपुर) में आपका स्वागत है। कृपया अपनी पसंदीदा भाषा चुनें:",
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
    assistantName: "हरी केटरिंग असिस्टंट",
    tagline: "सोपे स्टेप-बाय-स्टेप कोटेशन • मराठी",
    chooseLangPrompt:
      "नमस्कार! हरी फूड केटरर्स (नागपूर) मध्ये आपले स्वागत आहे. बोलण्यासाठी तुमची भाषा निवडा:",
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

export function WaiterBotDrawer() {
  const { waiterBotOpen, setWaiterBotOpen, selectedZone, showToast } =
    useStore();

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
      {/* Desktop & Tablet Subtle Assistant Launcher */}
      <button
        type="button"
        onClick={() => setWaiterBotOpen(true)}
        className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full border border-[#D6B06A]/55 bg-[#110806]/95 px-4 py-2.5 text-xs font-semibold text-[#E5C585] shadow-gold transition hover:scale-[1.03] hover:border-[#D6B06A]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-gradient text-[#110806]">
          <Bot className="h-3.5 w-3.5" />
        </span>
        <span>Quote Assistant</span>
      </button>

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
              className="flex h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#D6B06A]/40 bg-[#140B08] shadow-2xl sm:h-[620px] sm:max-w-md sm:rounded-3xl"
            >
              {/* Header Bar with Language Switcher & Reset */}
              <div className="flex shrink-0 items-center justify-between border-b border-[#D6B06A]/20 bg-[#110806] px-4 py-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gold-gradient text-[#110806]">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-bold text-[#FAF6EE] truncate">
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
                            ? "bg-[#D6B06A] text-[#110806]"
                            : "text-[#FAF6EE]/65 hover:text-[#FAF6EE]"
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
                      className="rounded-full border border-white/15 p-1.5 text-[#FAF6EE]/70 hover:border-[#D6B06A] hover:text-[#E5C585]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setWaiterBotOpen(false)}
                    aria-label="Close Assistant"
                    className="rounded-full border border-white/15 p-1.5 text-[#FAF6EE]/70 hover:border-[#D6B06A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Clean Step Progress Bar */}
              <div className="h-1 w-full bg-white/5 shrink-0">
                <div
                  style={{ width: `${(stepIndex / 6) * 100}%` }}
                  className="h-full bg-gradient-to-r from-[#D6B06A] to-emerald-400 transition-all duration-300"
                />
              </div>

              {/* Interactive Conversational Body */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                {/* History / Selected Choices Breadcrumb Pills */}
                {step !== "language" && (
                  <div className="flex flex-wrap gap-1.5 pb-1">
                    <span className="rounded-full border border-[#D6B06A]/35 bg-[#1D0F0A] px-2.5 py-0.5 text-[10px] font-semibold text-[#E5C585]">
                      {lang === "hi"
                        ? "हिंदी"
                        : lang === "mr"
                          ? "मराठी"
                          : "English"}
                    </span>
                    {stepIndex >= 3 && (
                      <span className="rounded-full border border-[#D6B06A]/35 bg-[#1D0F0A] px-2.5 py-0.5 text-[10px] font-semibold text-[#FAF6EE]/85">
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
                    <div className="rounded-2xl rounded-tl-sm border border-[#D6B06A]/25 bg-[#1C0E0A] p-4 text-xs leading-relaxed text-[#FAF6EE]">
                      <div className="mb-1.5 inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#D6B06A]">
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
                          className="flex w-full items-center justify-between rounded-2xl border border-[#D6B06A]/35 bg-[#110806] p-4 text-left transition hover:border-[#D6B06A] hover:bg-[#1E100B]"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#FAF6EE]">
                              {opt.title}
                            </p>
                            <p className="text-[11px] text-[#E5C585]/80">
                              {opt.sub}
                            </p>
                          </div>
                          <Sparkles className="h-4 w-4 text-[#D6B06A]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 2: SERVICE SELECTION */}
                {step === "service" && (
                  <div className="space-y-3.5">
                    <div className="rounded-2xl rounded-tl-sm border border-[#D6B06A]/25 bg-[#1C0E0A] p-4 text-xs leading-relaxed text-[#FAF6EE]">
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
                          className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#110806] p-3.5 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                        >
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-[#FAF6EE]">
                              {t.services[kind].title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#E5C585]/80">
                              {t.services[kind].sub}
                            </p>
                          </div>
                          <Check className="h-4 w-4 text-[#D6B06A]/60" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3: PACKAGE TIER / GUEST SLAB / TRAY TYPE */}
                {step === "tier_or_slab" && (
                  <div className="space-y-3.5">
                    <div className="rounded-2xl rounded-tl-sm border border-[#D6B06A]/25 bg-[#1C0E0A] p-4 text-xs leading-relaxed text-[#FAF6EE]">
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
                            className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#110806] p-4 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <div>
                              <span className="text-[10px] font-bold uppercase text-[#D6B06A]">
                                {pkg.tierBadge}
                              </span>
                              <p className="text-sm font-bold text-[#FAF6EE]">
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
                            className="flex items-center justify-between rounded-2xl border border-white/15 bg-[#110806] p-4 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <span className="text-sm font-bold text-[#FAF6EE]">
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
                            className="flex w-full items-center justify-between rounded-2xl border border-white/15 bg-[#110806] p-4 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#FAF6EE]">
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
                            className="flex w-full items-start justify-between gap-2 rounded-2xl border border-white/15 bg-[#110806] p-3.5 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#FAF6EE]">
                                {tray.name}
                              </p>
                              <p className="mt-0.5 text-[10px] text-[#FAF6EE]/65 line-clamp-2">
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
                    <div className="rounded-2xl rounded-tl-sm border border-[#D6B06A]/25 bg-[#1C0E0A] p-4 text-xs leading-relaxed text-[#FAF6EE]">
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
                            className="rounded-2xl border border-white/15 bg-[#110806] p-3.5 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <span className="block font-display text-lg font-bold text-[#E5C585]">
                              {num} Plates
                            </span>
                            <span className="block text-[10.5px] text-[#FAF6EE]/70">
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
                            className="w-full rounded-2xl border border-white/15 bg-[#110806] p-3.5 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <p className="text-xs font-bold text-[#E5C585]">
                              {String(opt.number).padStart(2, "0")}. {opt.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#FAF6EE]/75">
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
                                  ? "border-[#D6B06A] bg-[#D6B06A] text-[#110806]"
                                  : "border-white/15 bg-[#110806] text-[#FAF6EE]/75"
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
                              className="w-full rounded-2xl border border-white/15 bg-[#110806] p-3 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                            >
                              <p className="text-xs font-bold text-[#E5C585]">
                                0{opt.number}. {opt.title}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#FAF6EE]/75">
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
                            className="rounded-2xl border border-white/15 bg-[#110806] p-4 text-left transition hover:border-[#D6B06A] hover:bg-[#1D0F0A]"
                          >
                            <span className="block font-display text-lg font-bold text-[#E5C585]">
                              {qty} {t.traysWord}
                            </span>
                            <span className="block text-[10.5px] text-[#FAF6EE]/70">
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
                    <div className="rounded-2xl rounded-tl-sm border border-[#D6B06A]/25 bg-[#1C0E0A] p-4 text-xs leading-relaxed text-[#FAF6EE]">
                      {t.askVenueDetails}
                    </div>

                    <div className="space-y-3 rounded-2xl border border-white/10 bg-[#110806] p-4">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#D6B06A]">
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
                                  ? "border-[#D6B06A] bg-[#D6B06A] text-[#110806]"
                                  : "border-white/15 bg-[#170C09] text-[#FAF6EE]/75"
                              }`}
                            >
                              {z.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="relative">
                        <User className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D6B06A]/70" />
                        <input
                          type="text"
                          value={hostName}
                          onChange={(e) => setHostName(e.target.value)}
                          placeholder={t.namePlaceholder}
                          className="w-full rounded-xl border border-white/15 bg-[#170C09] py-2.5 pl-8 pr-3 text-xs text-[#FAF6EE] placeholder:text-[#FAF6EE]/40 focus:border-[#D6B06A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[10px] font-semibold text-[#FAF6EE]/60">
                          {t.dateLabel}
                        </label>
                        <div className="relative">
                          <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D6B06A]/70" />
                          <input
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-[#170C09] py-2.5 pl-8 pr-3 text-xs text-[#FAF6EE] focus:border-[#D6B06A] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep("quote")}
                      className="w-full rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-[#110806] shadow-gold hover:brightness-105"
                    >
                      {t.generateQuoteBtn}
                    </button>
                  </div>
                )}

                {/* STEP 6: GENERATED OFFICIAL QUOTATION & DIRECT OWNER SEND */}
                {step === "quote" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border-2 border-[#D6B06A]/65 bg-gradient-to-b from-[#23110C] to-[#110806] p-5 space-y-3.5 shadow-gold">
                      <div className="flex items-center justify-between border-b border-[#D6B06A]/20 pb-3">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#D6B06A]">
                          {t.quoteHeader}
                        </span>
                        <span className="rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-400/35">
                          100% Pure Veg
                        </span>
                      </div>

                      <div>
                        <h4 className="font-serif text-lg font-bold text-[#FAF6EE]">
                          {quoteSummary.title}
                        </h4>
                        <p className="mt-1 text-xs leading-snug text-[#FAF6EE]/75">
                          {quoteSummary.detailLine}
                        </p>
                      </div>

                      <div className="space-y-1.5 border-y border-white/10 py-3 text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#FAF6EE]/60">Rate / Qty</span>
                          <span className="font-semibold text-[#FAF6EE]">
                            {quoteSummary.quantityText}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#FAF6EE]/60">Venue Area</span>
                          <span className="font-semibold text-[#FAF6EE]">
                            {hostArea}, Nagpur
                          </span>
                        </div>
                        {eventDate && (
                          <div className="flex justify-between">
                            <span className="text-[#FAF6EE]/60">Date</span>
                            <span className="font-semibold text-[#FAF6EE]">
                              {eventDate}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between">
                        <span className="text-xs font-semibold text-[#FAF6EE]/70">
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
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold text-[#110806] shadow-gold transition hover:brightness-105"
                      >
                        <Send className="h-3.5 w-3.5" />
                        {t.sendToOwnerBtn}
                      </button>

                      {service === "banquet" && (
                        <button
                          type="button"
                          disabled={pdfBusy}
                          onClick={() => void handleDownloadAssistantPdf()}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D6B06A]/45 py-2.5 text-xs font-bold text-[#E5C585] hover:bg-[#D6B06A]/10 disabled:opacity-50"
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
                <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-[#110806] px-4 py-2.5 text-xs">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1 font-semibold text-[#FAF6EE]/70 hover:text-[#E5C585]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {t.backBtn}
                  </button>

                  <button
                    type="button"
                    onClick={handleRestart}
                    className="font-semibold text-[#D6B06A] hover:underline"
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
