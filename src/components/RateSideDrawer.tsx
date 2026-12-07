"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Minus,
  Sparkles,
  X,
} from "lucide-react";
import { formatINR } from "@/lib/pricing";
import type { DemoMetalRate } from "@/lib/demo-data";
import { useStore } from "./StoreProvider";

export function RateSideDrawer({ rates }: { rates: DemoMetalRate[] }) {
  const { ratesOpen, setRatesOpen, lang } = useStore();
  const isMr = lang === "mr";

  return (
    <>
      {/* Sleek Docked Right-Side Tab (Desktop & Tablet) */}
      <button
        type="button"
        onClick={() => setRatesOpen(true)}
        className="fixed right-0 top-1/2 z-30 -translate-y-1/2 hidden md:flex flex-col items-center gap-1.5 rounded-l-2xl border border-r-0 border-[#C59B5F]/50 bg-[#1B1815] px-2.5 py-4 text-[11px] font-semibold tracking-wider text-[#F2D399] shadow-xl hover:bg-[#9A6F26] hover:text-white transition-colors"
        aria-label="Open Live Gold Rates"
      >
        <Sparkles className="h-4 w-4 text-[#C59B5F]" />
        <span className="[writing-mode:vertical-rl] rotate-180 uppercase">
          {isMr ? "सोन्याचे दर" : "Gold Rates"}
        </span>
      </button>

      {/* Right Slide-Over Metal Rate Panel */}
      {ratesOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setRatesOpen(false)}
          />
          <div className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFE8DC] bg-[#1B1815] px-5 py-4 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#C59B5F]" />
                <div>
                  <h2 className="font-luxury text-xl font-semibold">
                    {isMr ? "आजचे सोने व चांदी दर" : "Daily Metal Rate Board"}
                  </h2>
                  <p className="text-[11px] text-[#CFC7BC]">
                    {isMr ? "अधिकृत अद्यतनित दर" : "Admin Configured Rates"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRatesOpen(false)}
                className="rounded-full p-1.5 text-[#CFC7BC] hover:bg-white/10 hover:text-white"
                aria-label="Close rates drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#FAF7F2]/50">
              <div className="rounded-xl border border-[#E6DAC8] bg-white px-3.5 py-2.5 text-[11px] text-[#6A6258]">
                Last Updated:{" "}
                <strong className="text-[#221F1B]">
                  {new Date(rates[0]?.updatedAt || Date.now()).toLocaleString(
                    "en-IN",
                    {
                      timeZone: "Asia/Kolkata",
                      dateStyle: "medium",
                      timeStyle: "short",
                    }
                  )}
                </strong>
              </div>

              {rates.map((rate) => {
                const diff = rate.ratePerGram - rate.previousRatePerGram;
                return (
                  <div
                    key={rate.id}
                    className="flex items-center justify-between rounded-2xl border border-[#EFE8DC] bg-white p-4 shadow-xs"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#221F1B]">
                        {rate.label}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[11px]">
                        {diff > 0 ? (
                          <span className="inline-flex items-center gap-0.5 font-medium text-emerald-700">
                            <ArrowUpRight className="h-3.5 w-3.5" />+
                            {formatINR(diff)}/g
                          </span>
                        ) : diff < 0 ? (
                          <span className="inline-flex items-center gap-0.5 font-medium text-red-600">
                            <ArrowDownRight className="h-3.5 w-3.5" />
                            {formatINR(diff)}/g
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 text-[#6A6258]">
                            <Minus className="h-3 w-3" /> Unchanged
                          </span>
                        )}
                        <span className="rounded bg-[#FAF7F2] px-1.5 py-0.5 text-[10px] text-[#6A6258] border border-[#EFE8DC]">
                          {rate.isDemo ? "Demo Sample" : rate.source}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-[#9A6F26]">
                        {formatINR(rate.ratePerGram)}
                        <span className="text-xs font-normal text-[#6A6258]">
                          /g
                        </span>
                      </div>
                      <div className="text-[11px] text-[#6A6258]">
                        {formatINR(rate.ratePerGram * 10)} / 10g
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-[#EFE8DC] bg-white p-4 flex gap-2">
              <Link
                href="/jewellery"
                onClick={() => setRatesOpen(false)}
                className="flex-1 rounded-full bg-[#221F1B] py-2.5 text-center text-xs font-semibold text-white hover:bg-[#9A6F26]"
              >
                {isMr ? "दागिने पहा" : "Shop Jewellery"}
              </Link>
              <Link
                href="/admin"
                onClick={() => setRatesOpen(false)}
                className="rounded-full border border-[#C59B5F] px-4 py-2.5 text-xs font-semibold text-[#221F1B] hover:bg-[#FAF7F2]"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
