"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Lock,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { formatINR } from "@/lib/pricing";
import { useStore } from "./StoreProvider";
import type { DemoMetalRate, SiteSettingsConfig } from "@/lib/demo-data";

interface DigitalGoldClientProps {
  settings: SiteSettingsConfig;
  gold24kRate: DemoMetalRate | undefined;
}

interface VaultHolding {
  id: string;
  grams: number;
  amountPaid: number;
  ratePerGram: number;
  paymentMethod: string;
  customerName: string;
  createdAt: string;
}

const STORAGE_KEY = "chintamani_digital_gold_vault_v1";

const PRESET_AMOUNTS = [101, 501, 1001, 5000, 10000, 25000];
const PRESET_GRAMS = [0.5, 1, 2, 5, 10];

export function DigitalGoldClient({
  settings,
  gold24kRate,
}: DigitalGoldClientProps) {
  const { lang, user } = useStore();
  const isMr = lang === "mr";

  const ratePerGram = gold24kRate?.ratePerGram || 7850;
  const [buyMode, setBuyMode] = useState<"RUPEES" | "GRAMS">("RUPEES");
  const [rupeeInput, setRupeeInput] = useState("5000");
  const [gramInput, setGramInput] = useState("1");
  const [customerName, setCustomerName] = useState(user?.name || "");
  const [customerPhone, setCustomerPhone] = useState(user?.phone || "");
  const [paymentMethod, setPaymentMethod] = useState("UPI / GPay / PhonePe");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<VaultHolding | null>(null);
  const [error, setError] = useState("");
  const [vault, setVault] = useState<VaultHolding[]>([]);
  const [lockSeconds, setLockSeconds] = useState(300);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setVault(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (user?.name && !customerName) setCustomerName(user.name);
    if (user?.phone && !customerPhone) setCustomerPhone(user.phone);
  }, [user, customerName, customerPhone]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLockSeconds((prev) => (prev <= 1 ? 300 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const calc = useMemo(() => {
    if (buyMode === "RUPEES") {
      const totalEntered = Math.max(0, Number(rupeeInput) || 0);
      const baseGoldValue = totalEntered / 1.03;
      const gstAmount = totalEntered - baseGoldValue;
      const grams = ratePerGram > 0 ? baseGoldValue / ratePerGram : 0;
      return {
        grams: Number(grams.toFixed(4)),
        baseGoldValue: Math.round(baseGoldValue),
        gstAmount: Math.round(gstAmount),
        totalPayable: Math.round(totalEntered),
      };
    } else {
      const grams = Math.max(0, Number(gramInput) || 0);
      const baseGoldValue = grams * ratePerGram;
      const gstAmount = baseGoldValue * 0.03;
      const totalPayable = baseGoldValue + gstAmount;
      return {
        grams: Number(grams.toFixed(4)),
        baseGoldValue: Math.round(baseGoldValue),
        gstAmount: Math.round(gstAmount),
        totalPayable: Math.round(totalPayable),
      };
    }
  }, [buyMode, rupeeInput, gramInput, ratePerGram]);

  const totalVaultGrams = useMemo(
    () => vault.reduce((sum, item) => sum + item.grams, 0),
    [vault]
  );

  const lockMinutes = String(Math.floor(lockSeconds / 60)).padStart(2, "0");
  const lockSecs = String(lockSeconds % 60).padStart(2, "0");

  async function handleBuyDigitalGold(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (calc.totalPayable < 100 || calc.grams <= 0) {
      setError(
        isMr
          ? "कृपया किमान ₹१०० ची रक्कम किंवा वजन प्रविष्ट करा."
          : "Please enter a minimum amount of ₹100."
      );
      return;
    }
    if (!customerName.trim() || customerPhone.trim().length < 8) {
      setError(
        isMr
          ? "कृपया तुमचे नाव आणि वैध मोबाईल नंबर प्रविष्ट करा."
          : "Please enter your name and valid mobile number."
      );
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: customerName.trim(),
          email: user?.email || "digitalgold@chintamanijewellers.example",
          phone: customerPhone.trim(),
          subject: `Digital Gold Purchase Request (${calc.grams.toFixed(4)}g - ${formatINR(calc.totalPayable)})`,
          message: `24KT 999.9 Digital Gold Purchase | Weight: ${calc.grams.toFixed(4)} g | Rate: ${formatINR(ratePerGram)}/g | Base: ${formatINR(calc.baseGoldValue)} | 3% GST: ${formatINR(calc.gstAmount)} | Total: ${formatINR(calc.totalPayable)} | Payment: ${paymentMethod}`,
        }),
      });

      const holding: VaultHolding = {
        id: `DG-${Date.now().toString().slice(-6)}`,
        grams: calc.grams,
        amountPaid: calc.totalPayable,
        ratePerGram,
        paymentMethod,
        customerName: customerName.trim(),
        createdAt: new Date().toISOString(),
      };
      const updated = [holding, ...vault];
      setVault(updated);
      setReceipt(holding);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
    } catch {
      setError("Could not submit order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white pb-16">
      {/* Editorial Hero Header */}
      <section className="bg-[#FAF7F2] border-b border-[#EFE8DC] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DAC8] bg-white px-3.5 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6F26]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                {isMr ? "२४ कॅरेट ९९९.९ शुद्ध डिजिटल सोने" : "24KT 999.9 Pure Digital Gold"}
              </div>
              <h1 className="font-luxury text-3xl sm:text-5xl font-semibold text-[#221F1B] leading-tight">
                {isMr
                  ? "फक्त ₹१०१ पासून शुद्ध डिजिटल सोने खरेदी करा"
                  : "Buy 24KT Pure Digital Gold, Starting at ₹101"}
              </h1>
              <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-[#6A6258]">
                {isMr
                  ? "आजच्या थेट दरात २४ कॅरेट ९९९.९ शुद्ध सोने डिजिटल व्हॉल्टमध्ये साठवा. हवे तेव्हा नाणी किंवा दागिन्यांमध्ये रूपांतरित करा."
                  : "Accumulate 24KT 999.9 pure gold online at transparent live rates. Redeem anytime for 24KT gold coins or bespoke jewellery at our Ahilyanagar flagship."}
              </p>

              {/* Live Rate & Timer Pill */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="rounded-2xl border border-[#C59B5F]/50 bg-white px-4 py-2.5 shadow-xs">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A6F26]">
                    {isMr ? "आजचा २४ कॅरेट दर" : "Live 24KT Buy Rate"}
                  </p>
                  <p className="text-lg sm:text-xl font-bold text-[#221F1B]">
                    {formatINR(ratePerGram)}
                    <span className="text-xs font-normal text-[#6A6258]"> / gram</span>
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E6DAC8] bg-white px-4 py-2.5 text-xs text-[#5C5349]">
                  <Lock className="h-4 w-4 text-[#9A6F26]" />
                  <span>
                    {isMr ? "दर लॉक वेळ:" : "Rate Locked:"}{" "}
                    <strong className="text-[#221F1B]">
                      {lockMinutes}:{lockSecs}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Vault Summary Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E6DAC8] bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[#EFE8DC] pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2] border border-[#C59B5F]/40 text-[#9A6F26]">
                      <Wallet className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6F26]">
                        {isMr ? "माझे डिजिटल गोल्ड व्हॉल्ट" : "Your Digital Gold Vault"}
                      </p>
                      <h2 className="font-luxury text-xl font-semibold text-[#221F1B]">
                        {totalVaultGrams.toFixed(4)} g
                      </h2>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-[#6A6258]">
                      {isMr ? "अंदाजित मूल्य" : "Current Value"}
                    </p>
                    <p className="text-base font-bold text-[#221F1B]">
                      {formatINR(Math.round(totalVaultGrams * ratePerGram))}
                    </p>
                  </div>
                </div>

                {vault.length > 0 ? (
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {vault.slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl bg-[#FAF7F2] px-3 py-2 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-[#221F1B]">{item.id}</span>
                          <span className="ml-2 text-[#6A6258]">
                            {item.grams.toFixed(4)} g
                          </span>
                        </div>
                        <span className="font-semibold text-[#9A6F26]">
                          {formatINR(item.amountPaid)}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#6A6258]">
                    {isMr
                      ? "तुमची पहिली डिजिटल गोल्ड खरेदी केल्यावर तुमचे शिल्लक सोने येथे दिसेल."
                      : "Your purchased 24KT digital gold balance and transaction receipts will appear here."}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/jewellery/bullion"
                    className="inline-flex items-center gap-1 rounded-full border border-[#C59B5F] px-3.5 py-1.5 text-[11px] font-semibold text-[#221F1B] hover:bg-[#FAF7F2]"
                  >
                    <Coins className="h-3.5 w-3.5 text-[#9A6F26]" />
                    {isMr ? "नाण्यांमध्ये रूपांतरित करा" : "Redeem for Coins"}
                  </Link>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                      "Hello Chintamani Jewellers, I would like assistance with Digital Gold."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2] border border-[#E6DAC8] px-3.5 py-1.5 text-[11px] font-semibold text-[#5C5349] hover:border-[#C59B5F]"
                  >
                    WhatsApp Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator & Purchase Form */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left 7 Cols: Interactive Buy Calculator */}
            <form
              onSubmit={handleBuyDigitalGold}
              className="lg:col-span-7 rounded-3xl border border-[#E6DAC8] bg-white p-5 sm:p-8 shadow-sm space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8DC] pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6F26]">
                    {isMr ? "झटपट खरेदी" : "Instant Purchase"}
                  </p>
                  <h2 className="font-luxury text-2xl sm:text-3xl font-semibold text-[#221F1B]">
                    {isMr ? "डिजिटल गोल्ड कॅल्क्युलेटर" : "Buy 24KT Digital Gold"}
                  </h2>
                </div>

                {/* Buy in Rupees vs Grams Toggle */}
                <div className="inline-flex rounded-full border border-[#E6DAC8] bg-[#FAF7F2] p-1">
                  <button
                    type="button"
                    onClick={() => setBuyMode("RUPEES")}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      buyMode === "RUPEES"
                        ? "bg-[#221F1B] text-white"
                        : "text-[#6A6258] hover:text-[#221F1B]"
                    }`}
                  >
                    {isMr ? "रुपयांमध्ये (₹)" : "Buy in Rupees (₹)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBuyMode("GRAMS")}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                      buyMode === "GRAMS"
                        ? "bg-[#221F1B] text-white"
                        : "text-[#6A6258] hover:text-[#221F1B]"
                    }`}
                  >
                    {isMr ? "ग्रॅममध्ये (g)" : "Buy in Grams (g)"}
                  </button>
                </div>
              </div>

              {/* Input & Presets */}
              {buyMode === "RUPEES" ? (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6A6258]">
                    {isMr ? "रक्कम प्रविष्ट करा (₹)" : "Enter Amount (Inclusive of 3% GST)"}
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-[#9A6F26]">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="100"
                      step="1"
                      value={rupeeInput}
                      onChange={(e) => setRupeeInput(e.target.value)}
                      className="w-full rounded-2xl border border-[#E6DAC8] bg-[#FAF7F2] pl-9 pr-4 py-3.5 text-xl font-bold text-[#221F1B] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setRupeeInput(String(amt))}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          rupeeInput === String(amt)
                            ? "border-[#9A6F26] bg-[#9A6F26] text-white"
                            : "border-[#E6DAC8] bg-[#FAF7F2] text-[#221F1B] hover:border-[#C59B5F]"
                        }`}
                      >
                        {formatINR(amt)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#6A6258]">
                    {isMr ? "सोने वजन (ग्रॅम)" : "Enter Gold Weight (Grams)"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={gramInput}
                      onChange={(e) => setGramInput(e.target.value)}
                      className="w-full rounded-2xl border border-[#E6DAC8] bg-[#FAF7F2] px-4 py-3.5 text-xl font-bold text-[#221F1B] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#9A6F26]">
                      grams
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PRESET_GRAMS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGramInput(String(g))}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          gramInput === String(g)
                            ? "border-[#9A6F26] bg-[#9A6F26] text-white"
                            : "border-[#E6DAC8] bg-[#FAF7F2] text-[#221F1B] hover:border-[#C59B5F]"
                        }`}
                      >
                        {g} g
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Live Price Breakdown Box */}
              <div className="rounded-2xl border border-[#EFE8DC] bg-[#FAF7F2] p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#5C5349]">
                  <span>{isMr ? "मिळणारे शुद्ध सोने (२४ कॅरेट)" : "24KT Gold Weight You Get"}</span>
                  <span className="font-bold text-sm text-[#221F1B]">
                    {calc.grams.toFixed(4)} g
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5349]">
                  <span>{isMr ? "मूळ सोन्याचे मूल्य" : "Gold Value"}</span>
                  <span className="font-medium text-[#221F1B]">
                    {formatINR(calc.baseGoldValue)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5349]">
                  <span>{isMr ? "जीएसटी (३%)" : "GST (3%)"}</span>
                  <span className="font-medium text-[#221F1B]">
                    {formatINR(calc.gstAmount)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E6DAC8] pt-2 text-sm font-bold text-[#221F1B]">
                  <span>{isMr ? "एकूण देय रक्कम" : "Total Payable"}</span>
                  <span className="text-[#9A6F26]">{formatINR(calc.totalPayable)}</span>
                </div>
              </div>

              {/* Buyer Details */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[#5C5349] mb-1">
                    {isMr ? "पूर्ण नाव" : "Full Name"}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aarav Deshmukh"
                    className="w-full rounded-xl border border-[#E6DAC8] px-3.5 py-2.5 text-xs focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#5C5349] mb-1">
                    {isMr ? "मोबाईल / व्हॉट्सॲप नंबर" : "Mobile / WhatsApp Number"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-xl border border-[#E6DAC8] px-3.5 py-2.5 text-xs focus:border-[#C59B5F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#5C5349] mb-1.5">
                  {isMr ? "पेमेंट पर्याय" : "Payment Preference"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    "UPI / GPay / PhonePe",
                    "Card / Net Banking",
                    "Pay at Showroom",
                  ].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                        paymentMethod === method
                          ? "border-[#9A6F26] bg-[#FAF7F2] text-[#221F1B] font-semibold"
                          : "border-[#E6DAC8] bg-white text-[#6A6258]"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              {receipt && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 space-y-2 text-xs text-emerald-900">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {isMr
                      ? `डिजिटल गोल्ड नोंदणी यशस्वी! (${receipt.id})`
                      : `Digital Gold Order Confirmed (${receipt.id})`}
                  </div>
                  <p>
                    {receipt.grams.toFixed(4)} g of 24KT 999.9 gold locked at{" "}
                    {formatINR(receipt.ratePerGram)}/g for{" "}
                    <strong>{formatINR(receipt.amountPaid)}</strong>. Added to your
                    Digital Gold Vault above.
                  </p>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Chintamani Jewellers, I booked Digital Gold (${receipt.id}): ${receipt.grams.toFixed(4)}g for ${formatINR(receipt.amountPaid)} via ${receipt.paymentMethod}. Name: ${receipt.customerName}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800"
                  >
                    Confirm Payment on WhatsApp <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#221F1B] py-3.5 text-sm font-semibold text-white transition hover:bg-[#9A6F26] disabled:opacity-60"
              >
                {submitting
                  ? isMr
                    ? "प्रक्रिया सुरू आहे..."
                    : "Locking Rate & Confirming..."
                  : isMr
                    ? `${formatINR(calc.totalPayable)} मध्ये डिजिटल गोल्ड खरेदी करा`
                    : `Buy ${calc.grams.toFixed(4)}g Gold for ${formatINR(calc.totalPayable)}`}
              </button>
            </form>

            {/* Right 5 Cols: 4 Trust Pillars & Redemption Guide */}
            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-[#E6DAC8] bg-[#FAF7F2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-gold-coins.jpg"
                  alt="24KT 999.9 Pure Gold Bullion and Coins"
                  className="h-48 w-full object-cover"
                />
                <div className="p-5 sm:p-6 space-y-4">
                  <h3 className="font-luxury text-2xl font-semibold text-[#221F1B]">
                    {isMr
                      ? "चिंतामणी डिजिटल गोल्ड का निवडावे?"
                      : "Why Buy Digital Gold With Us?"}
                  </h3>
                  <div className="space-y-3">
                    {[
                      {
                        icon: Award,
                        title: isMr ? "२४ कॅरेट ९९९.९ शुद्धता" : "24KT 999.9 Pure Gold",
                        desc: isMr
                          ? "प्रत्येक ग्रॅममागे १००% शुद्ध सोन्याची खात्री."
                          : "Backed 1:1 by physical 24KT 999.9 fine gold.",
                      },
                      {
                        icon: ShieldCheck,
                        title: isMr ? "सुरक्षित व्हॉल्ट व विमा" : "Insured Vault Custody",
                        desc: isMr
                          ? "लॉकर शुल्काशिवाय सुरक्षित साठवणूक."
                          : "Zero locker charges with full vault insurance.",
                      },
                      {
                        icon: Sparkles,
                        title: isMr ? "नाणी किंवा दागिन्यांत रूपांतर" : "Redeem for Coins or Jewellery",
                        desc: isMr
                          ? "अहिल्यानगर शोरूममधून हवे तेव्हा दागिने घ्या."
                          : "Convert your balance into 24KT coins or 22KT bridal jewellery anytime.",
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.title} className="flex items-start gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-[#C59B5F]/40 text-[#9A6F26]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-semibold text-[#221F1B]">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-[#6A6258]">{item.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
