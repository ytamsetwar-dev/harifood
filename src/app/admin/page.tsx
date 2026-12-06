"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CalendarDays,
  CheckCircle2,
  IndianRupee,
  Lock,
  MessageCircle,
  Plus,
  RefreshCw,
  Save,
  Sliders,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  BRAND_INFO,
  DEFAULT_KITCHEN_SETTINGS,
  DEFAULT_WEEKLY_MENU,
  KitchenSettings,
  WeeklyDayMenu,
} from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import {
  BookedDateEntry,
  DateAvailabilityStatus,
  fetchWebsiteLeads,
  isSupabaseConfigured,
  WebsiteLead,
} from "@/lib/supabase";
import { formatINR } from "@/lib/whatsapp";

type AdminTab = "today" | "weekly" | "dates" | "leads";

export default function AdminDashboardPage() {
  const {
    kitchenSettings,
    updateKitchenSettings,
    weeklyMenu,
    updateWeeklyMenu,
    bookedDates,
    updateBookedDates,
    toastMessage,
    showToast,
  } = useStore();

  const expectedPin = process.env.NEXT_PUBLIC_ADMIN_PIN || "2026";
  const [pinInput, setPinInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("today");
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [newEventDate, setNewEventDate] = useState("");
  const [newDateNote, setNewDateNote] = useState("");

  const [leads, setLeads] = useState<WebsiteLead[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  const [draftSettings, setDraftSettings] = useState<KitchenSettings>(
    DEFAULT_KITCHEN_SETTINGS
  );
  const [draftWeekly, setDraftWeekly] =
    useState<WeeklyDayMenu[]>(DEFAULT_WEEKLY_MENU);

  useEffect(() => {
    setDraftSettings(kitchenSettings);
  }, [kitchenSettings]);

  useEffect(() => {
    setDraftWeekly(weeklyMenu);
  }, [weeklyMenu]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.sessionStorage.getItem("hari_admin_unlocked") === "true") {
        setUnlocked(true);
      }
    }
  }, []);

  const refreshLeads = async () => {
    setLoadingLeads(true);
    const data = await fetchWebsiteLeads();
    setLeads(data);
    setLoadingLeads(false);
  };

  useEffect(() => {
    if (unlocked) {
      void refreshLeads();
    }
  }, [unlocked]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === expectedPin) {
      setUnlocked(true);
      setPinError("");
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem("hari_admin_unlocked", "true");
      }
    } else {
      setPinError("Incorrect PIN. Default PIN is 2026.");
    }
  };

  const totalPipelineValue = useMemo(
    () => leads.reduce((sum, l) => sum + (Number(l.estimatedValue) || 0), 0),
    [leads]
  );

  const cateringLeadsCount = useMemo(
    () => leads.filter((l) => l.leadType === "catering").length,
    [leads]
  );

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateKitchenSettings(draftSettings);
  };

  const handleSaveWeekly = async () => {
    await updateWeeklyMenu(draftWeekly);
  };

  const selectedDay = draftWeekly[selectedDayIdx] ?? draftWeekly[0];

  const updateSelectedDay = (
    field: "lunch" | "dinner" | "specialNote",
    value: string
  ) => {
    setDraftWeekly((prev) =>
      prev.map((item, idx) =>
        idx === selectedDayIdx ? { ...item, [field]: value } : item
      )
    );
  };

  const handleAddOrUpdateDate = async (
    targetStatus: DateAvailabilityStatus
  ) => {
    if (!newEventDate) {
      showToast("Please pick an event date first");
      return;
    }
    const entry: BookedDateEntry = {
      eventDate: newEventDate,
      status: targetStatus,
      note:
        newDateNote.trim() ||
        (targetStatus === "booked"
          ? "Date Fully Booked"
          : "Only 1 Catering Slot Remaining"),
    };
    const filtered = bookedDates.filter((d) => d.eventDate !== newEventDate);
    const next = [...filtered, entry].sort((a, b) =>
      a.eventDate.localeCompare(b.eventDate)
    );
    await updateBookedDates(next);
    setNewEventDate("");
    setNewDateNote("");
  };

  const handleRemoveDate = async (dateStr: string) => {
    await updateBookedDates(
      bookedDates.filter((d) => d.eventDate !== dateStr)
    );
  };

  const handleToggleDateStatus = async (entry: BookedDateEntry) => {
    const nextStatus: DateAvailabilityStatus =
      entry.status === "booked" ? "limited" : "booked";
    await updateBookedDates(
      bookedDates.map((d) =>
        d.eventDate === entry.eventDate
          ? {
              ...d,
              status: nextStatus,
              note:
                nextStatus === "booked"
                  ? "Date Fully Booked"
                  : "Only 1 Catering Slot Remaining",
            }
          : d
      )
    );
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian px-4 text-ivory">
        <div className="w-full max-w-sm rounded-3xl border border-gold/30 bg-obsidian-card p-8 text-center shadow-obsidian">
          <div className="flex justify-center">
            <BrandLogo variant="dark" size={72} showWordmark={false} />
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
            <Lock className="h-3.5 w-3.5" />
            Owner Kitchen Login
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold">
            Hari Food Hospitality
          </h1>
          <p className="mt-1 text-xs text-ivory/60">
            Enter 4-digit PIN (Default: 2026)
          </p>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="• • • •"
              className="w-full rounded-2xl border border-gold/40 bg-obsidian px-4 py-3.5 text-center font-mono text-2xl tracking-[0.5em] text-gold-light focus:border-gold focus:outline-none"
            />
            {pinError && (
              <p className="text-xs font-semibold text-saffron-light">
                {pinError}
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-gold-gradient py-3.5 text-sm font-bold text-obsidian shadow-gold"
            >
              Open Kitchen Control →
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-ivory/55 hover:text-gold-light"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian pb-16 text-ivory">
      {/* Clean Minimal Top Bar */}
      <header className="border-b border-gold/20 bg-obsidian-soft/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandLogo variant="dark" size={44} showWordmark />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block rounded-full border border-ivory/15 px-3 py-1 text-[11px] text-ivory/70">
              {isSupabaseConfigured() ? "Cloud Sync ON" : "Local Mode"}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-obsidian"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Live Site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-8 sm:px-6">
        {/* Welcome & Quick Mode Switcher */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
              Welcome, {BRAND_INFO.managingDirector}
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Kitchen Control Center
            </h1>
          </div>

          {/* Simple 4-Tab Pill Bar */}
          <div className="inline-flex flex-wrap rounded-2xl border border-gold/25 bg-obsidian-card p-1">
            {[
              { id: "today" as const, label: "Today's Kitchen", icon: Sliders },
              {
                id: "weekly" as const,
                label: "Weekly Menu",
                icon: CalendarDays,
              },
              { id: "dates" as const, label: "Event Dates", icon: Calendar },
              { id: "leads" as const, label: "Orders & Leads", icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-gold text-obsidian shadow-sm"
                      : "text-ivory/70 hover:text-ivory"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {toastMessage && (
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-herb/20 px-4 py-3 text-xs font-semibold text-emerald-200">
            <CheckCircle2 className="h-4 w-4" />
            {toastMessage}
          </div>
        )}

        {/* TAB 1: TODAY'S KITCHEN (10-SECOND CONTROLS) */}
        {activeTab === "today" && (
          <form
            onSubmit={handleSaveSettings}
            className="space-y-6 rounded-3xl border border-gold/25 bg-obsidian-card p-6 sm:p-8"
          >
            {/* Big Clear ON/OFF Switches */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-2xl border border-ivory/10 bg-obsidian p-4">
                <div>
                  <p className="text-sm font-bold text-ivory">Lunch Service</p>
                  <p className="text-xs text-ivory/55">
                    Cut-off: {draftSettings.lunchCutoffTime}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="time"
                    value={draftSettings.lunchCutoffTime}
                    onChange={(e) =>
                      setDraftSettings((s) => ({
                        ...s,
                        lunchCutoffTime: e.target.value,
                      }))
                    }
                    className="rounded-lg border border-ivory/15 bg-obsidian-soft px-2 py-1 text-xs text-ivory"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraftSettings((s) => ({
                        ...s,
                        lunchAvailable: !s.lunchAvailable,
                      }))
                    }
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      draftSettings.lunchAvailable
                        ? "bg-emerald-herb text-ivory"
                        : "bg-ivory/15 text-ivory/60"
                    }`}
                  >
                    {draftSettings.lunchAvailable ? "OPEN" : "CLOSED"}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-ivory/10 bg-obsidian p-4">
                <div>
                  <p className="text-sm font-bold text-ivory">Dinner Service</p>
                  <p className="text-xs text-ivory/55">
                    Cut-off: {draftSettings.dinnerCutoffTime}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="time"
                    value={draftSettings.dinnerCutoffTime}
                    onChange={(e) =>
                      setDraftSettings((s) => ({
                        ...s,
                        dinnerCutoffTime: e.target.value,
                      }))
                    }
                    className="rounded-lg border border-ivory/15 bg-obsidian-soft px-2 py-1 text-xs text-ivory"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraftSettings((s) => ({
                        ...s,
                        dinnerAvailable: !s.dinnerAvailable,
                      }))
                    }
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      draftSettings.dinnerAvailable
                        ? "bg-emerald-herb text-ivory"
                        : "bg-ivory/15 text-ivory/60"
                    }`}
                  >
                    {draftSettings.dinnerAvailable ? "OPEN" : "CLOSED"}
                  </button>
                </div>
              </div>
            </div>

            {/* Today's Special Dish */}
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gold-light">
                  Today&apos;s Special Sabzi / Thali Name
                </label>
                <input
                  type="text"
                  value={draftSettings.todaySpecialTitle}
                  onChange={(e) =>
                    setDraftSettings((s) => ({
                      ...s,
                      todaySpecialTitle: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-gold/30 bg-obsidian px-4 py-3 text-sm font-semibold text-ivory focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ivory/65">
                  Short Description
                </label>
                <input
                  type="text"
                  value={draftSettings.todaySpecialSubtitle}
                  onChange={(e) =>
                    setDraftSettings((s) => ({
                      ...s,
                      todaySpecialSubtitle: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian px-4 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            {/* Clean 5-Price Row */}
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gold-light">
                Tiffin &amp; PG Monthly Prices (₹)
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  { label: "Standard Box", key: "standardThaliPrice" as const },
                  { label: "Deluxe Box", key: "deluxeThaliPrice" as const },
                  { label: "PG Trial", key: "trialThaliPrice" as const },
                  { label: "PG 1-Time", key: "pgOneTimePrice" as const },
                  { label: "PG 2-Time", key: "pgTwoTimePrice" as const },
                ].map((field) => (
                  <div
                    key={field.key}
                    className="rounded-xl border border-ivory/10 bg-obsidian p-3"
                  >
                    <label className="block text-[11px] text-ivory/60">
                      {field.label}
                    </label>
                    <input
                      type="number"
                      value={draftSettings[field.key]}
                      onChange={(e) =>
                        setDraftSettings((s) => ({
                          ...s,
                          [field.key]: Number(e.target.value),
                        }))
                      }
                      className="mt-1 w-full bg-transparent font-display text-xl font-bold text-gold-light focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setDraftSettings(DEFAULT_KITCHEN_SETTINGS);
                  showToast("Reset to default rates — click Publish to save");
                }}
                className="text-xs text-ivory/55 hover:text-gold-light"
              >
                Reset to Brochure Defaults
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3 text-xs font-bold text-obsidian shadow-gold"
              >
                <Save className="h-4 w-4" />
                Save &amp; Publish Live
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: WEEKLY MENU (ONE DAY AT A TIME) */}
        {activeTab === "weekly" && (
          <div className="space-y-6 rounded-3xl border border-gold/25 bg-obsidian-card p-6 sm:p-8">
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {draftWeekly.map((day, idx) => (
                <button
                  key={day.dayKey}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                    idx === selectedDayIdx
                      ? "bg-gold text-obsidian"
                      : "border border-ivory/15 bg-obsidian text-ivory/75 hover:border-gold/50"
                  }`}
                >
                  {day.dayFull}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-saffron-light">
                  {selectedDay.dayFull} — Lunch Menu
                </label>
                <textarea
                  rows={2}
                  value={selectedDay.lunch}
                  onChange={(e) => updateSelectedDay("lunch", e.target.value)}
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-emerald-300">
                  {selectedDay.dayFull} — Dinner Menu
                </label>
                <textarea
                  rows={2}
                  value={selectedDay.dinner}
                  onChange={(e) => updateSelectedDay("dinner", e.target.value)}
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-ivory/65">
                  Day Highlight Tag (Optional)
                </label>
                <input
                  type="text"
                  value={selectedDay.specialNote ?? ""}
                  onChange={(e) =>
                    updateSelectedDay("specialNote", e.target.value)
                  }
                  placeholder="e.g., Sunday Royal Feast"
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian px-4 py-2.5 text-xs text-ivory focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveWeekly}
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3 text-xs font-bold text-obsidian shadow-gold"
              >
                <Save className="h-4 w-4" />
                Save Weekly Planner
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: EVENT DATES AVAILABILITY MANAGER (5-SECOND TOGGLE) */}
        {activeTab === "dates" && (
          <div className="space-y-6 rounded-3xl border border-gold/25 bg-obsidian-card p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                Live Catering Calendar Control
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-ivory">
                Mark Booked or Limited Event Dates
              </h2>
              <p className="mt-1 text-xs text-ivory/65">
                Dates marked here show instant live availability &amp; urgency
                alerts when customers pick a date in the Catering Proposal
                Builder.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-ivory/10 bg-obsidian p-4 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-3">
                <label className="mb-1 block text-[11px] font-semibold text-ivory/70">
                  Pick Date
                </label>
                <input
                  type="date"
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian-soft px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-[11px] font-semibold text-ivory/70">
                  Note (Optional)
                </label>
                <input
                  type="text"
                  value={newDateNote}
                  onChange={(e) => setNewDateNote(e.target.value)}
                  placeholder="e.g., Wedding Reception 700 Plates"
                  className="w-full rounded-xl border border-ivory/15 bg-obsidian-soft px-3 py-2 text-xs text-ivory"
                />
              </div>
              <div className="sm:col-span-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleAddOrUpdateDate("booked")}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-red-900/70 border border-red-400/40 px-3 py-2 text-xs font-bold text-red-100 hover:bg-red-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Mark Booked
                </button>
                <button
                  type="button"
                  onClick={() => void handleAddOrUpdateDate("limited")}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-saffron/25 border border-saffron/60 px-3 py-2 text-xs font-bold text-saffron-light hover:bg-saffron hover:text-obsidian"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Mark Limited
                </button>
              </div>
            </div>

            <div className="divide-y divide-ivory/10">
              {bookedDates.length === 0 ? (
                <p className="py-6 text-center text-xs text-ivory/55">
                  All dates are currently open and available.
                </p>
              ) : (
                bookedDates.map((entry) => (
                  <div
                    key={entry.eventDate}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-gold-light">
                        {entry.eventDate}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase ${
                          entry.status === "booked"
                            ? "bg-red-900/60 text-red-200 border border-red-400/40"
                            : "bg-saffron/20 text-saffron-light border border-saffron/50"
                        }`}
                      >
                        {entry.status === "booked"
                          ? "Fully Booked"
                          : "Limited (1 Slot Left)"}
                      </span>
                      {entry.note && (
                        <span className="text-xs text-ivory/65">
                          {entry.note}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleToggleDateStatus(entry)}
                        className="rounded-lg border border-gold/35 px-3 py-1.5 text-[11px] font-semibold text-gold-light hover:bg-gold/15"
                      >
                        Switch to{" "}
                        {entry.status === "booked" ? "Limited" : "Booked"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleRemoveDate(entry.eventDate)}
                        aria-label={`Remove ${entry.eventDate}`}
                        className="rounded-lg border border-ivory/15 p-1.5 text-ivory/60 hover:border-red-400 hover:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: LEADS & REVENUE */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gold/25 bg-obsidian-card p-5">
                <div className="flex items-center justify-between text-xs text-ivory/60">
                  <span>Total Inquiries</span>
                  <Users className="h-4 w-4 text-gold" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold">
                  {leads.length}
                </p>
              </div>
              <div className="rounded-2xl border border-gold/25 bg-obsidian-card p-5">
                <div className="flex items-center justify-between text-xs text-ivory/60">
                  <span>Pipeline Value</span>
                  <IndianRupee className="h-4 w-4 text-saffron" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-gold-light">
                  {formatINR(totalPipelineValue)}
                </p>
              </div>
              <div className="rounded-2xl border border-gold/25 bg-obsidian-card p-5">
                <div className="flex items-center justify-between text-xs text-ivory/60">
                  <span>Catering Quotes</span>
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold">
                  {cateringLeadsCount}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-gold/25 bg-obsidian-card p-6">
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                <h2 className="font-serif text-xl font-bold">
                  Recent WhatsApp Inquiries
                </h2>
                <button
                  type="button"
                  onClick={() => void refreshLeads()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 px-3 py-1.5 text-xs font-semibold text-gold-light"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loadingLeads ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
              </div>

              <div className="divide-y divide-ivory/10">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-gold-light">
                          {lead.leadType.replace("_", " ")}
                        </span>
                        <span className="text-sm font-bold text-ivory">
                          {lead.customerName || "Website Customer"}
                        </span>
                        <span className="text-xs text-ivory/50">
                          • {lead.zone || "Nagpur"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ivory/75">
                        {lead.details}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-display text-lg font-bold text-gold-light">
                        {lead.estimatedValue > 0
                          ? formatINR(lead.estimatedValue)
                          : "—"}
                      </span>
                      {lead.phone && (
                        <a
                          href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-herb px-3 py-1.5 text-xs font-bold text-ivory"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Reply
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
