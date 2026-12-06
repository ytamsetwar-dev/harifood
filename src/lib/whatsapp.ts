import { BRAND_INFO } from "@/data/menuData";
import { LeadType, logWebsiteLead } from "@/lib/supabase";

export interface WhatsAppDispatchParams {
  leadType: LeadType;
  message: string;
  estimatedValue: number;
  details: string;
  source: string;
  customerName?: string;
  phone?: string;
  zone?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_INFO.primaryWhatsApp}?text=${encoded}`;
}

export async function dispatchWhatsAppLead(
  params: WhatsAppDispatchParams
): Promise<string> {
  // Log asynchronously to Supabase (or local fallback) without blocking popup
  void logWebsiteLead({
    leadType: params.leadType,
    customerName: params.customerName,
    phone: params.phone,
    zone: params.zone,
    details: params.details,
    estimatedValue: params.estimatedValue,
    source: params.source,
  });

  const url = buildWhatsAppUrl(params.message);
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return url;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
