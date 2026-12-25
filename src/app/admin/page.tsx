"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  IndianRupee,
  Lock,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BRAND_INFO } from "@/data/menuData";
import { useStore } from "@/context/StoreContext";
import {
  BookedDateEntry,
  DateAvailabilityStatus,
  fetchWebsiteLeads,
  isSupabaseConfigured,
  WebsiteLead,
} from "@/lib/supabase";
import { formatINR } from "@/lib/whatsapp";

type AdminTab = "dates" | "leads";
type LeadFilter = "all" | "visitor_enquiry" | "quotes";

function normalizeWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}

export default function AdminDashboardPage() {
  const { bookedDates, updateBookedDates, toastMessage, showToast } =
    useStore();

  const expectedPin = process.env.NEXT_PUBLIC_ADMIN_PIN || "2026";
  const [pinInput, setPinInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("dates");
  const [newEventDate, setNewEventDate] = useState("");
  const [newDateNote, setNewDateNote] = useState("");

  const [leads, setLeads] = useState<WebsiteLead[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [leadFilter, setLeadFilter] = useState<LeadFilter>("all");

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
      setPinError("Incorrect Catering Admin PIN. Please try again.");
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

  const visitorLeadsCount = useMemo(
    () => leads.filter((l) => l.leadType === "visitor_enquiry").length,
    [leads]
  );

  const filteredLeads = useMemo(() => {
    if (leadFilter === "visitor_enquiry") {
      return leads.filter((l) => l.leadType === "visitor_enquiry");
    }
    if (leadFilter === "quotes") {
      return leads.filter((l) => l.leadType !== "visitor_enquiry");
    }
    return leads;
  }, [leads, leadFilter]);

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
      <div className="flex min-h-screen items-center justify-center bg-[#0C0A09] px-4 text-[#FAF8F4]">
        <div className="w-full max-w-sm rounded-3xl border border-[#C9A050]/30 bg-[#151210] p-8 text-center shadow-2xl">
          <div className="flex justify-center">
            <BrandLogo variant="dark" size={72} showWordmark={false} />
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C585]">
            <Lock className="h-3.5 w-3.5" />
            Owner Catering Portal
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold">
            {BRAND_INFO.cateringBrandName}
          </h1>
          <p className="mt-1 text-xs text-[#FAF8F4]/60">
            Enter authorized Kitchen Manager PIN
          </p>

          <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="• • • •"
              className="w-full rounded-2xl border border-[#C9A050]/40 bg-[#0C0A09] px-4 py-3.5 text-center font-mono text-2xl tracking-[0.5em] text-[#E5C585] focus:border-[#C9A050] focus:outline-none"
            />
            {pinError && (
              <p className="text-xs font-semibold text-amber-400">{pinError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-gold-gradient py-3.5 text-sm font-bold text-[#0C0A09] shadow-gold"
            >
              Unlock Catering Desk →
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-[#FAF8F4]/55 hover:text-[#E5C585]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0A09] pb-16 text-[#FAF8F4]">
      <header className="border-b border-[#C9A050]/20 bg-[#0C0A09]/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <BrandLogo variant="dark" size={58} showWordmark={false} />

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block rounded-full border border-white/15 px-3 py-1 text-[11px] text-[#FAF8F4]/70">
              {isSupabaseConfigured() ? "Cloud Sync ON" : "Local Mode"}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A050] px-4 py-2 text-xs font-bold text-[#0C0A09]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Live Site
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5C585]">
              Welcome, {BRAND_INFO.managingDirector}
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              Catering Booking Control
            </h1>
          </div>

          <div className="inline-flex flex-wrap rounded-2xl border border-[#C9A050]/25 bg-[#151210] p-1">
            {[
              { id: "dates" as const, label: "Event Dates", icon: Calendar },
              {
                id: "leads" as const,
                label: `Leads & Visitors (${leads.length})`,
                icon: Users,
              },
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
                      ? "bg-[#C9A050] text-[#0C0A09] shadow-sm"
                      : "text-[#FAF8F4]/70 hover:text-[#FAF8F4]"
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
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-950/50 px-4 py-3 text-xs font-semibold text-emerald-200">
            <CheckCircle2 className="h-4 w-4" />
            {toastMessage}
          </div>
        )}

        {/* TAB 1: EVENT DATES AVAILABILITY MANAGER */}
        {activeTab === "dates" && (
          <div className="space-y-6 rounded-3xl border border-[#C9A050]/25 bg-[#151210] p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5C585]">
                Live Catering Calendar Control
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#FAF8F4]">
                Mark Booked or Limited Event Dates
              </h2>
              <p className="mt-1 text-xs text-[#FAF8F4]/65">
                Dates marked here show instant live availability when families
                pick an event date in the Catering Quote Studio.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#0C0A09] p-4 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-3">
                <label className="mb-1 block text-[11px] font-semibold text-[#FAF8F4]/70">
                  Pick Date
                </label>
                <input
                  type="date"
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#151210] px-3 py-2 text-xs text-[#FAF8F4]"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-[11px] font-semibold text-[#FAF8F4]/70">
                  Note (Optional)
                </label>
                <input
                  type="text"
                  value={newDateNote}
                  onChange={(e) => setNewDateNote(e.target.value)}
                  placeholder="e.g., Wedding Reception 700 Plates"
                  className="w-full rounded-xl border border-white/15 bg-[#151210] px-3 py-2 text-xs text-[#FAF8F4]"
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
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl bg-amber-600/25 border border-amber-400/60 px-3 py-2 text-xs font-bold text-amber-200 hover:bg-amber-500 hover:text-[#0C0A09]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Mark Limited
                </button>
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {bookedDates.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#FAF8F4]/55">
                  All dates are currently open and available.
                </p>
              ) : (
                bookedDates.map((entry) => (
                  <div
                    key={entry.eventDate}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-[#E5C585]">
                        {entry.eventDate}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase ${
                          entry.status === "booked"
                            ? "bg-red-900/60 text-red-200 border border-red-400/40"
                            : "bg-amber-500/20 text-amber-200 border border-amber-400/50"
                        }`}
                      >
                        {entry.status === "booked"
                          ? "Fully Booked"
                          : "Limited (1 Slot Left)"}
                      </span>
                      {entry.note && (
                        <span className="text-xs text-[#FAF8F4]/65">
                          {entry.note}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleToggleDateStatus(entry)}
                        className="rounded-lg border border-[#C9A050]/35 px-3 py-1.5 text-[11px] font-semibold text-[#E5C585] hover:bg-[#C9A050]/15"
                      >
                        Switch to{" "}
                        {entry.status === "booked" ? "Limited" : "Booked"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleRemoveDate(entry.eventDate)}
                        aria-label={`Remove ${entry.eventDate}`}
                        className="rounded-lg border border-white/15 p-1.5 text-[#FAF8F4]/60 hover:border-red-400 hover:text-red-300"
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

        {/* TAB 2: CATERING LEADS & VISITOR ENQUIRIES */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#C9A050]/25 bg-[#151210] p-5">
                <div className="flex items-center justify-between text-xs text-[#FAF8F4]/60">
                  <span>Total Inquiries</span>
                  <Users className="h-4 w-4 text-[#C9A050]" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold">
                  {leads.length}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-400/35 bg-[#151210] p-5">
                <div className="flex items-center justify-between text-xs text-emerald-300">
                  <span>Visitor Popups</span>
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-emerald-300">
                  {visitorLeadsCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C9A050]/25 bg-[#151210] p-5">
                <div className="flex items-center justify-between text-xs text-[#FAF8F4]/60">
                  <span>Catering Quotes</span>
                  <TrendingUp className="h-4 w-4 text-[#C9A050]" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold">
                  {cateringLeadsCount}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C9A050]/25 bg-[#151210] p-5">
                <div className="flex items-center justify-between text-xs text-[#FAF8F4]/60">
                  <span>Pipeline Value</span>
                  <IndianRupee className="h-4 w-4 text-amber-400" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-[#E5C585]">
                  {formatINR(totalPipelineValue)}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#C9A050]/25 bg-[#151210] p-6">
              <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-bold">
                    Website Visitor Popups &amp; Event Inquiries
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#FAF8F4]/60">
                    Captures passive website visitors who fill the popup form as
                    well as quote &amp; Waiter Bot leads.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: "all" as const, label: `All (${leads.length})` },
                    {
                      id: "visitor_enquiry" as const,
                      label: `Visitor Popups (${visitorLeadsCount})`,
                    },
                    {
                      id: "quotes" as const,
                      label: `Quotes (${leads.length - visitorLeadsCount})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setLeadFilter(f.id)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                        leadFilter === f.id
                          ? "bg-[#C9A050] text-[#0C0A09]"
                          : "border border-white/15 text-[#FAF8F4]/70 hover:border-[#C9A050]/50"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => void refreshLeads()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A050]/35 px-3 py-1.5 text-xs font-semibold text-[#E5C585]"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${loadingLeads ? "animate-spin" : ""}`}
                    />
                    Refresh
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/10">
                {filteredLeads.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#FAF8F4]/55">
                    No entries found for this filter yet.
                  </p>
                ) : (
                  filteredLeads.map((lead) => {
                    const isVisitorPopup = lead.leadType === "visitor_enquiry";
                    const formattedDate = new Date(
                      lead.createdAt
                    ).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    });
                    return (
                      <div
                        key={lead.id}
                        className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                                isVisitorPopup
                                  ? "border border-emerald-400/40 bg-emerald-950/60 text-emerald-300"
                                  : "bg-[#C9A050]/15 text-[#E5C585]"
                              }`}
                            >
                              {isVisitorPopup
                                ? "VISITOR POPUP"
                                : lead.leadType.replace("_", " ")}
                            </span>
                            <span className="text-sm font-bold text-[#FAF8F4]">
                              {lead.customerName || "Website Visitor"}
                            </span>
                            {lead.phone && (
                              <span className="font-mono text-xs font-semibold text-[#E5C585]">
                                {lead.phone}
                              </span>
                            )}
                            <span className="text-xs text-[#FAF8F4]/50">
                              • {lead.zone || "Nagpur"} • {formattedDate}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#FAF8F4]/75">
                            {lead.details}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <span className="font-display text-lg font-bold text-[#E5C585] mr-1">
                            {lead.estimatedValue > 0
                              ? formatINR(lead.estimatedValue)
                              : "—"}
                          </span>
                          {lead.phone && (
                            <>
                              <a
                                href={`tel:${lead.phone.replace(/\s+/g, "")}`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#C9A050]/45 px-3 py-1.5 text-xs font-bold text-[#E5C585] hover:bg-[#C9A050]/15"
                              >
                                <Phone className="h-3.5 w-3.5" />
                                Call
                              </a>
                              <a
                                href={`https://wa.me/${normalizeWhatsAppDigits(lead.phone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-600"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                Reply
                              </a>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
