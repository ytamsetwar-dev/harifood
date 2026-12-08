"use client";

import React from "react";

const CELEBRATIONS = [
  {
    no: "01",
    title: "Weddings & Receptions",
    range: "500 – 1,500+ Plates",
    price: "From ₹1,50,000",
    note: "Turnkey multi-cuisine spreads with +10% complimentary extra food buffer.",
    href: "#catering-menus",
  },
  {
    no: "02",
    title: "Short Party Combos",
    range: "15 – 100 Guests",
    price: "₹10,000 – ₹28,000",
    note: "10 curated fixed menus for birthdays, anniversaries & family poojas.",
    href: "#catering-menus",
  },
  {
    no: "03",
    title: "Snacks & Hi-Tea",
    range: "25 – 200 Guests",
    price: "₹200 – ₹250 / pax",
    note: "Hot snacks combos with complimentary mineral water bottles.",
    href: "#catering-menus",
  },
  {
    no: "04",
    title: "Executive Veg Trays",
    range: "Corporate & Bulk",
    price: "₹120 – ₹360 / tray",
    note: "9 hygienic box-packed options including Vardhadi, Diet & Upavas trays.",
    href: "#catering-menus",
  },
];

export function PartyEventsSection() {
  return (
    <section
      id="party-caterers"
      className="bg-[#FAF6EE] text-[#1F1714] border-b border-[#1F1714]/10 py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#7C2D12]">
              Celebrations &amp; Corporate Gatherings
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1F1714] sm:text-4xl">
              Pure-Veg Formats for Every Occasion
            </h2>
          </div>
          <a
            href="#catering-calculator"
            className="text-xs font-semibold text-[#7C2D12] hover:underline"
          >
            Calculate Budget &amp; Check Date →
          </a>
        </div>

        {/* Clean Architectural 4-Column Hairline Strip (Zero Clunky Shimmer Boxes) */}
        <div className="grid grid-cols-1 divide-y divide-[#1F1714]/12 border-y border-[#1F1714]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {CELEBRATIONS.map((item) => (
            <a
              key={item.no}
              href={item.href}
              className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#F3EBD9]/55 sm:px-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#7C2D12]">
                    {item.no}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1F1714]/55">
                    {item.range}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#1F1714] group-hover:text-[#7C2D12] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#1F1714]/70">
                  {item.note}
                </p>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#1F1714]/10 pt-3">
                <span className="font-display text-base font-bold text-[#1F1714]">
                  {item.price}
                </span>
                <span className="text-[11px] font-semibold text-[#7C2D12] opacity-75 group-hover:opacity-100">
                  View →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
