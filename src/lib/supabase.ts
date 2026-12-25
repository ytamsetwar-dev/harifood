import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  DEFAULT_KITCHEN_SETTINGS,
  DEFAULT_WEEKLY_MENU,
  KitchenSettings,
  WeeklyDayMenu,
} from "@/data/menuData";

export type LeadType =
  | "tiffin"
  | "a_la_carte"
  | "catering"
  | "bulk_box"
  | "pause_meal"
  | "feedback"
  | "waiter_bot"
  | "visitor_enquiry"
  | "referral";

export interface WebsiteLead {
  id: string;
  createdAt: string;
  leadType: LeadType;
  customerName?: string;
  phone?: string;
  zone?: string;
  details: string;
  estimatedValue: number;
  source: string;
}

const STORAGE_KEYS = {
  leads: "hari_website_leads_v1",
  settings: "hari_kitchen_settings_v1",
  weeklyMenu: "hari_weekly_menu_v1",
  bookedDates: "hari_booked_dates_v1",
};

export type DateAvailabilityStatus = "booked" | "limited";

export interface BookedDateEntry {
  eventDate: string; // YYYY-MM-DD
  status: DateAvailabilityStatus;
  note?: string;
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  cachedClient = createClient(url, anonKey);
  return cachedClient;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

const SEEDED_INITIAL_LEADS: WebsiteLead[] = [
  {
    id: "seed-1",
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    leadType: "catering",
    customerName: "Rajesh Deshmukh",
    phone: "+91 9823011420",
    zone: "Dighori Lawns",
    details: "Standard Package • 700 Plates • Wedding Reception Inquiry",
    estimatedValue: 265000,
    source: "catering_calculator",
  },
  {
    id: "seed-2",
    createdAt: new Date(Date.now() - 1000 * 60 * 115).toISOString(),
    leadType: "catering",
    customerName: "Snehal Kulkarni",
    phone: "+91 9049218831",
    zone: "Sarvashree Nagar",
    details: "Short Menu Party Combo • 26–50 Persons (Option #1 Chole Feast)",
    estimatedValue: 18000,
    source: "short_menu_builder",
  },
  {
    id: "seed-3",
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    leadType: "bulk_box",
    customerName: "Vidarbha Agro Office",
    phone: "+91 9765422190",
    zone: "Hudkeshwar Road",
    details: "Snacks Catering (40 Pax @ ₹250) + Special Veg Trays",
    estimatedValue: 10000,
    source: "snacks_catering_builder",
  },
  {
    id: "seed-4",
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    leadType: "visitor_enquiry",
    customerName: "Ankita Joshi",
    phone: "+91 9823451209",
    zone: "Besa",
    details:
      "Visitor Enquiry Popup • Wedding Banquet • ~500 Guests • Callback requested",
    estimatedValue: 150000,
    source: "idle_visitor_popup",
  },
];

function safeReadStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export async function logWebsiteLead(
  payload: Omit<WebsiteLead, "id" | "createdAt">
): Promise<WebsiteLead> {
  const newLead: WebsiteLead = {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `lead-${Date.now()}`,
    createdAt: new Date().toISOString(),
    ...payload,
  };

  // Always update local fallback immediately for instant zero-latency UI
  const existing = safeReadStorage<WebsiteLead[]>(
    STORAGE_KEYS.leads,
    SEEDED_INITIAL_LEADS
  );
  safeWriteStorage(STORAGE_KEYS.leads, [newLead, ...existing].slice(0, 150));

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem("hari_lead_captured", "true");
      if (payload.leadType === "visitor_enquiry") {
        window.localStorage.setItem("hari_popup_submitted", "true");
      }
    } catch {
      // Ignore storage access errors
    }
  }

  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from("website_leads").insert({
        lead_type: payload.leadType,
        customer_name: payload.customerName ?? null,
        phone: payload.phone ?? null,
        zone: payload.zone ?? null,
        details: payload.details,
        estimated_value: payload.estimatedValue,
        source: payload.source,
      });
    } catch {
      // Silent graceful fallback
    }
  }

  return newLead;
}

export async function fetchWebsiteLeads(): Promise<WebsiteLead[]> {
  const localLeads = safeReadStorage<WebsiteLead[]>(
    STORAGE_KEYS.leads,
    SEEDED_INITIAL_LEADS
  );
  const client = getSupabaseClient();
  if (!client) return localLeads;

  try {
    const { data, error } = await client
      .from("website_leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error || !data) return localLeads;

    return data.map((row) => ({
      id: String(row.id),
      createdAt: String(row.created_at),
      leadType: (row.lead_type as LeadType) || "tiffin",
      customerName: row.customer_name || undefined,
      phone: row.phone || undefined,
      zone: row.zone || undefined,
      details: String(row.details || ""),
      estimatedValue: Number(row.estimated_value || 0),
      source: String(row.source || "website"),
    }));
  } catch {
    return localLeads;
  }
}

export async function loadKitchenSettings(): Promise<KitchenSettings> {
  const local = safeReadStorage<KitchenSettings>(
    STORAGE_KEYS.settings,
    DEFAULT_KITCHEN_SETTINGS
  );
  const client = getSupabaseClient();
  if (!client) return local;

  try {
    const { data, error } = await client
      .from("kitchen_settings")
      .select("*")
      .eq("id", "default")
      .single();

    if (error || !data) return local;

    const merged: KitchenSettings = {
      lunchCutoffTime: String(
        data.lunch_cutoff_time || DEFAULT_KITCHEN_SETTINGS.lunchCutoffTime
      ),
      dinnerCutoffTime: String(
        data.dinner_cutoff_time || DEFAULT_KITCHEN_SETTINGS.dinnerCutoffTime
      ),
      lunchAvailable:
        typeof data.lunch_available === "boolean"
          ? data.lunch_available
          : DEFAULT_KITCHEN_SETTINGS.lunchAvailable,
      dinnerAvailable:
        typeof data.dinner_available === "boolean"
          ? data.dinner_available
          : DEFAULT_KITCHEN_SETTINGS.dinnerAvailable,
      todaySpecialTitle: String(
        data.today_special_title || DEFAULT_KITCHEN_SETTINGS.todaySpecialTitle
      ),
      todaySpecialSubtitle: String(
        data.today_special_subtitle ||
          DEFAULT_KITCHEN_SETTINGS.todaySpecialSubtitle
      ),
      standardThaliPrice: Number(
        data.standard_thali_price ?? DEFAULT_KITCHEN_SETTINGS.standardThaliPrice
      ),
      deluxeThaliPrice: Number(
        data.deluxe_thali_price ?? DEFAULT_KITCHEN_SETTINGS.deluxeThaliPrice
      ),
      trialThaliPrice: Number(
        data.trial_thali_price ?? DEFAULT_KITCHEN_SETTINGS.trialThaliPrice
      ),
      pgOneTimePrice: Number(
        data.pg_one_time_price ?? DEFAULT_KITCHEN_SETTINGS.pgOneTimePrice
      ),
      pgTwoTimePrice: Number(
        data.pg_two_time_price ?? DEFAULT_KITCHEN_SETTINGS.pgTwoTimePrice
      ),
    };
    safeWriteStorage(STORAGE_KEYS.settings, merged);
    return merged;
  } catch {
    return local;
  }
}

export async function saveKitchenSettings(
  settings: KitchenSettings
): Promise<void> {
  safeWriteStorage(STORAGE_KEYS.settings, settings);
  const client = getSupabaseClient();
  if (!client) return;

  try {
    await client.from("kitchen_settings").upsert({
      id: "default",
      updated_at: new Date().toISOString(),
      lunch_cutoff_time: settings.lunchCutoffTime,
      dinner_cutoff_time: settings.dinnerCutoffTime,
      lunch_available: settings.lunchAvailable,
      dinner_available: settings.dinnerAvailable,
      today_special_title: settings.todaySpecialTitle,
      today_special_subtitle: settings.todaySpecialSubtitle,
      standard_thali_price: settings.standardThaliPrice,
      deluxe_thali_price: settings.deluxeThaliPrice,
      trial_thali_price: settings.trialThaliPrice,
      pg_one_time_price: settings.pgOneTimePrice,
      pg_two_time_price: settings.pgTwoTimePrice,
    });
  } catch {
    // Graceful local fallback already saved
  }
}

export async function loadWeeklyMenu(): Promise<WeeklyDayMenu[]> {
  const local = safeReadStorage<WeeklyDayMenu[]>(
    STORAGE_KEYS.weeklyMenu,
    DEFAULT_WEEKLY_MENU
  );
  const client = getSupabaseClient();
  if (!client) return local;

  try {
    const { data, error } = await client.from("weekly_menu").select("*");
    if (error || !data || data.length === 0) return local;

    const map = new Map(
      data.map((row) => [
        String(row.day_key),
        {
          lunch: String(row.lunch || ""),
          dinner: String(row.dinner || ""),
          specialNote: row.special_note ? String(row.special_note) : undefined,
        },
      ])
    );

    const merged = DEFAULT_WEEKLY_MENU.map((day) => {
      const override = map.get(day.dayKey);
      return override
        ? {
            ...day,
            lunch: override.lunch || day.lunch,
            dinner: override.dinner || day.dinner,
            specialNote: override.specialNote ?? day.specialNote,
          }
        : day;
    });
    safeWriteStorage(STORAGE_KEYS.weeklyMenu, merged);
    return merged;
  } catch {
    return local;
  }
}

export async function saveWeeklyMenu(menu: WeeklyDayMenu[]): Promise<void> {
  safeWriteStorage(STORAGE_KEYS.weeklyMenu, menu);
  const client = getSupabaseClient();
  if (!client) return;

  try {
    await client.from("weekly_menu").upsert(
      menu.map((item) => ({
        day_key: item.dayKey,
        lunch: item.lunch,
        dinner: item.dinner,
        special_note: item.specialNote ?? null,
      }))
    );
  } catch {
    // Graceful fallback
  }
}

const DEFAULT_BOOKED_DATES: BookedDateEntry[] = [
  {
    eventDate: "2026-12-14",
    status: "booked",
    note: "Grand Wedding Booking (1,000 Plates)",
  },
  {
    eventDate: "2026-12-20",
    status: "limited",
    note: "Only 1 Catering Slot Remaining",
  },
];

export async function loadBookedDates(): Promise<BookedDateEntry[]> {
  const local = safeReadStorage<BookedDateEntry[]>(
    STORAGE_KEYS.bookedDates,
    DEFAULT_BOOKED_DATES
  );
  const client = getSupabaseClient();
  if (!client) return local;

  try {
    const { data, error } = await client
      .from("booked_dates")
      .select("*")
      .order("event_date", { ascending: true });
    if (error || !data) return local;

    const mapped: BookedDateEntry[] = data.map((row) => ({
      eventDate: String(row.event_date),
      status: row.status === "limited" ? "limited" : "booked",
      note: row.note ? String(row.note) : undefined,
    }));
    safeWriteStorage(STORAGE_KEYS.bookedDates, mapped);
    return mapped;
  } catch {
    return local;
  }
}

export async function saveBookedDates(
  entries: BookedDateEntry[]
): Promise<void> {
  safeWriteStorage(STORAGE_KEYS.bookedDates, entries);
  const client = getSupabaseClient();
  if (!client) return;

  try {
    await client.from("booked_dates").delete().neq("event_date", "");
    if (entries.length > 0) {
      await client.from("booked_dates").upsert(
        entries.map((e) => ({
          event_date: e.eventDate,
          status: e.status,
          note: e.note ?? null,
        }))
      );
    }
  } catch {
    // Graceful fallback
  }
}
