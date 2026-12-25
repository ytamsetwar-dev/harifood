import { jsPDF } from "jspdf";
import { BRAND_INFO } from "@/data/menuData";
import { CateringDishCategory } from "@/data/cateringCustomMenu";

export interface CateringProposalInput {
  customerName: string;
  eventType: string;
  eventDate: string;
  venueArea: string;
  tierLabel: string;
  plates: number;
  estimatedBudget: number;
  availabilityLabel: string;
  selectedCategories: CateringDishCategory[];
}

function formatPdfINR(amount: number): string {
  return `Rs. ${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

async function loadLogoDataUrl(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/images/hariom-caterers-logo.png");
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function generateCateringProposalPDF(
  input: CateringProposalInput
): Promise<void> {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  const drawHeader = async (isFirstPage: boolean) => {
    // Deep Royal Terracotta-Obsidian Header Band
    doc.setFillColor(28, 10, 8);
    doc.rect(0, 0, pageWidth, isFirstPage ? 42 : 24, "F");

    // Brushed Gold Bottom Accent Line
    doc.setDrawColor(200, 157, 84);
    doc.setLineWidth(0.7);
    doc.line(0, isFirstPage ? 42 : 24, pageWidth, isFirstPage ? 42 : 24);

    if (isFirstPage) {
      const logoUrl = await loadLogoDataUrl();
      if (logoUrl) {
        doc.addImage(logoUrl, "PNG", margin, 6.5, 36, 25.5);
      }

      const textX = logoUrl ? margin + 40 : margin;
      doc.setTextColor(228, 186, 134);
      doc.setFont("times", "bold");
      doc.setFontSize(15.5);
      doc.text("HARI OM CATERERS (HARI FOOD HOSPITALITY) - NAGPUR", textX, 14);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(242, 152, 73);
      doc.text(
        "Best Pure-Veg Wedding, Banquet, Party & Corporate Catering Services in Nagpur",
        textX,
        19.5
      );

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(235, 224, 208);
      doc.text(
        `FSSAI Lic. No: ${BRAND_INFO.fssai}   |   100% Pure Vegetarian Kitchen`,
        textX,
        25
      );
      doc.text(
        "Plot No. 16, Sarvashree Nagar, Near Ganpati Mandir, Nagpur - 440034",
        textX,
        30
      );
      doc.text(
        `WhatsApp & Orders: ${BRAND_INFO.primaryPhone} / ${BRAND_INFO.secondaryPhone}   |   harifoodhospitality.com`,
        textX,
        35
      );
    } else {
      doc.setTextColor(228, 186, 134);
      doc.setFont("times", "bold");
      doc.setFontSize(11);
      doc.text(
        "HARI OM CATERERS (HARI FOOD HOSPITALITY) - NAGPUR",
        margin,
        14
      );
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(235, 224, 208);
      doc.text(`Contact: ${BRAND_INFO.primaryPhone}`, pageWidth - margin, 14, {
        align: "right",
      });
    }
  };

  await drawHeader(true);

  let y = 50;

  // Proposal Title Banner
  doc.setFillColor(248, 236, 218);
  doc.setDrawColor(200, 157, 84);
  doc.roundedRect(margin, y, contentWidth, 12, 2, 2, "FD");
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  doc.setTextColor(58, 28, 14);
  doc.text("CUSTOMIZED CATERING MENU & QUOTATION PROPOSAL", margin + 4, y + 7.8);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(122, 31, 22);
  doc.text(
    `Generated: ${new Date().toLocaleDateString("en-IN")}`,
    pageWidth - margin - 4,
    y + 7.5,
    { align: "right" }
  );

  y += 17;

  // Client & Event Details Box
  doc.setFillColor(255, 252, 247);
  doc.setDrawColor(220, 198, 166);
  doc.roundedRect(margin, y, contentWidth, 34, 2, 2, "FD");

  const col1X = margin + 4;
  const col2X = margin + contentWidth / 2 + 2;

  doc.setFontSize(8.5);
  doc.setTextColor(110, 70, 45);
  doc.setFont("helvetica", "bold");
  doc.text("CLIENT NAME:", col1X, y + 7);
  doc.text("EVENT TYPE:", col1X, y + 14);
  doc.text("VENUE / AREA:", col1X, y + 21);
  doc.text("EVENT DATE:", col1X, y + 28);

  doc.text("SELECTED TIER:", col2X, y + 7);
  doc.text("PLATE COUNT:", col2X, y + 14);
  doc.text("ESTIMATED TOTAL:", col2X, y + 21);
  doc.text("50% ADVANCE:", col2X, y + 28);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(30, 15, 10);
  doc.text(input.customerName || "Valued Guest", col1X + 28, y + 7);
  doc.text(input.eventType, col1X + 28, y + 14);
  doc.text(input.venueArea || "Nagpur", col1X + 28, y + 21);
  doc.text(
    `${input.eventDate || "To be finalized"} (${input.availabilityLabel})`,
    col1X + 28,
    y + 28
  );

  doc.setFont("helvetica", "bold");
  doc.text(input.tierLabel, col2X + 32, y + 7);
  doc.text(`${input.plates} Plates`, col2X + 32, y + 14);
  doc.setTextColor(122, 31, 22);
  doc.text(formatPdfINR(input.estimatedBudget), col2X + 32, y + 21);
  doc.setTextColor(30, 107, 67);
  doc.text(
    formatPdfINR(Math.round(input.estimatedBudget * 0.5)),
    col2X + 32,
    y + 28
  );

  y += 41;

  // Section Title: Selected Dishes
  doc.setFont("times", "bold");
  doc.setFontSize(12);
  doc.setTextColor(58, 28, 14);
  doc.text("CURATED CATEGORY-WISE MENU SELECTIONS", margin, y);
  y += 2.5;
  doc.setDrawColor(200, 157, 84);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  for (const cat of input.selectedCategories) {
    if (cat.dishes.length === 0) continue;
    const dishText = cat.dishes.join("  •  ");
    const wrapped = doc.splitTextToSize(dishText, contentWidth - 8) as string[];
    const blockHeight = 7 + wrapped.length * 4.5 + 3;

    if (y + blockHeight > pageHeight - 36) {
      doc.addPage();
      await drawHeader(false);
      y = 32;
    }

    doc.setFillColor(250, 244, 234);
    doc.setDrawColor(228, 208, 178);
    doc.roundedRect(margin, y, contentWidth, blockHeight, 1.5, 1.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(122, 31, 22);
    doc.text(cat.title.toUpperCase(), margin + 4, y + 5.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(40, 22, 12);
    doc.text(wrapped, margin + 4, y + 10.2);

    y += blockHeight + 3;
  }

  // Terms & Signature Block
  if (y + 38 > pageHeight - 16) {
    doc.addPage();
    await drawHeader(false);
    y = 32;
  }

  y += 3;
  doc.setFillColor(28, 10, 8);
  doc.roundedRect(margin, y, contentWidth, 32, 2, 2, "F");
  doc.setDrawColor(200, 157, 84);
  doc.roundedRect(margin, y, contentWidth, 32, 2, 2, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(228, 186, 134);
  doc.text("OFFICIAL BOOKING TERMS & GUARANTEES", margin + 4, y + 6.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(245, 236, 222);
  doc.text(
    "1. 50% advance payment is required to lock your event date and booking slot.",
    margin + 4,
    y + 12.5
  );
  doc.text(
    "2. Full remaining balance must be cleared prior to event start.",
    margin + 4,
    y + 17.5
  );
  doc.text(
    "3. 10% complimentary extra food buffer is included on 500 & 1,000 plate packages.",
    margin + 4,
    y + 22.5
  );
  doc.setTextColor(228, 186, 134);
  doc.setFont("helvetica", "bold");
  doc.text(
    `Authorized By: ${BRAND_INFO.managingDirector} (Managing Director) • ${BRAND_INFO.primaryPhone}`,
    margin + 4,
    y + 28.2
  );

  const safeName = (input.customerName || "Event")
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-");
  doc.save(`Hari-Food-Hospitality-Proposal-${safeName}.pdf`);
}
