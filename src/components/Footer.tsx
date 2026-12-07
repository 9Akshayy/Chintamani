"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { SiteSettingsConfig } from "@/lib/demo-data";
import { useStore } from "./StoreProvider";

export function Footer({ settings }: { settings: SiteSettingsConfig }) {
  const { lang } = useStore();
  const isMr = lang === "mr";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (res.ok) {
      setStatus(data.message);
      setEmail("");
    } else {
      setStatus(data.error || "Unable to subscribe");
    }
  }

  return (
    <footer className="bg-[#1B1815] text-[#EDE6DB] pb-24 lg:pb-10">
      {/* Top Luxury Inner Circle Bar */}
      <div className="border-b border-[#2F2A24] bg-[#231F1B]">
        <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-start md:items-center justify-between gap-4 px-4 py-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
              {isMr ? "चिंतामणी ज्वेलर्स विशेष क्लब" : "The Chintamani Inner Circle"}
            </p>
            <h3 className="font-luxury text-xl sm:text-2xl font-semibold text-white">
              {isMr
                ? "नवीन डिझाइन्स आणि सोन्याचे दर थेट ईमेलवर मिळवा"
                : "Private Previews, Bridal Launches & Daily Rate Updates"}
            </h3>
          </div>
          <div className="w-full md:w-auto">
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isMr ? "ईमेल पत्ता" : "Your email address"}
                className="w-full md:w-64 rounded-full border border-[#3E372F] bg-[#1B1815] px-4 py-2 text-xs text-white placeholder:text-[#9D9488] focus:border-[#C59B5F] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#C59B5F] px-5 py-2 text-xs font-semibold text-[#1B1815] hover:bg-[#D4AE74] transition-colors"
              >
                {isMr ? "जॉईन करा" : "Join"}
              </button>
            </form>
            {status && (
              <p className="mt-1.5 text-[11px] text-[#E6C78E]">{status}</p>
            )}
          </div>
        </div>
      </div>

      {/* Main 4-Column Editorial Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Col 1: House of Chintamani & Showroom */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={settings.logoUrl || "/images/brand-crest.svg"}
                alt={settings.businessName}
                className="h-10 w-10 rounded-full border border-[#C59B5F]/60 bg-white p-1"
              />
              <div>
                <h3 className="font-luxury text-2xl font-semibold tracking-wide text-white">
                  {settings.businessName}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C59B5F]">
                  {settings.tagline}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[#B8AFA3] max-w-md">
              {isMr
                ? "अहिल्यानगरमधील विश्वासार्ह सुवर्णदालन — पारदर्शक वजन, स्पष्ट घडणावळ आणि शुद्ध २२ कॅरेट सोने, हिरे, चांदी व प्लॅटिनम दागिने."
                : "Fine 22KT gold, 18KT diamond, silver, and 950 platinum jewellery crafted with transparent weight disclosure, itemised billing, and bespoke family service."}
            </p>
            <div className="space-y-2 text-xs text-[#CFC7BC]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C59B5F] mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#C59B5F]">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#C59B5F]">
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#3A332C] px-3.5 py-1 text-[#CFC7BC] hover:border-[#C59B5F] hover:text-white"
              >
                Instagram
              </a>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#3A332C] px-3.5 py-1 text-[#CFC7BC] hover:border-[#C59B5F] hover:text-white"
              >
                Facebook
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#3A332C] px-3.5 py-1 text-[#CFC7BC] hover:border-[#C59B5F] hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Col 2: Fine Jewellery */}
          <div>
            <h4 className="font-luxury text-lg font-semibold text-[#C59B5F] mb-3.5">
              {isMr ? "दागिने विभाग" : "Fine Jewellery"}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#CFC7BC]">
              <li><Link href="/jewellery/gold" className="hover:text-[#C59B5F]">22KT Gold Jewellery</Link></li>
              <li><Link href="/jewellery/diamond" className="hover:text-[#C59B5F]">18KT Diamond Jewellery</Link></li>
              <li><Link href="/jewellery/silver" className="hover:text-[#C59B5F]">925 Silver Jewellery</Link></li>
              <li><Link href="/jewellery/platinum" className="hover:text-[#C59B5F]">950 Platinum Jewellery</Link></li>
              <li><Link href="/jewellery/gold-coins" className="hover:text-[#C59B5F]">24KT Gold Coins</Link></li>
              <li><Link href="/jewellery/bullion" className="hover:text-[#C59B5F]">Bullion &amp; Silver Coins</Link></li>
              <li><Link href="/collections" className="hover:text-[#C59B5F]">Signature Collections</Link></li>
            </ul>
          </div>

          {/* Col 3: Client Care & Guides */}
          <div>
            <h4 className="font-luxury text-lg font-semibold text-[#C59B5F] mb-3.5">
              {isMr ? "ग्राहक सेवा व मार्गदर्शन" : "Client Care & Guides"}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#CFC7BC]">
              <li><Link href="/store-locator" className="hover:text-[#C59B5F]">Showroom Locator</Link></li>
              <li><Link href="/contact" className="hover:text-[#C59B5F]">Book Consultation</Link></li>
              <li><Link href="/guides/jewellery-care" className="hover:text-[#C59B5F]">Jewellery Care Guide</Link></li>
              <li><Link href="/guides/ring-size" className="hover:text-[#C59B5F]">Ring Size Guide</Link></li>
              <li><Link href="/guides/gold-purity" className="hover:text-[#C59B5F]">Gold Purity Guide</Link></li>
              <li><Link href="/guides/diamond" className="hover:text-[#C59B5F]">Diamond 4Cs Guide</Link></li>
              <li><Link href="/faq" className="hover:text-[#C59B5F]">Pricing &amp; Order FAQs</Link></li>
            </ul>
          </div>

          {/* Col 4: The House & Policies */}
          <div>
            <h4 className="font-luxury text-lg font-semibold text-[#C59B5F] mb-3.5">
              {isMr ? "आमचे नियम व माहिती" : "House & Policies"}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#CFC7BC]">
              <li><Link href="/about" className="hover:text-[#C59B5F]">About Our Heritage</Link></li>
              <li><Link href="/policies/shipping" className="hover:text-[#C59B5F]">Insured Shipping</Link></li>
              <li><Link href="/policies/returns" className="hover:text-[#C59B5F]">Returns &amp; Exchanges</Link></li>
              <li><Link href="/policies/refund" className="hover:text-[#C59B5F]">Refund Policy</Link></li>
              <li><Link href="/policies/privacy" className="hover:text-[#C59B5F]">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="hover:text-[#C59B5F]">Terms &amp; Conditions</Link></li>
              <li><Link href="/admin" className="hover:text-[#C59B5F]">Admin Portal</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Trust & Payment Infrastructure Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#2F2A24] pt-6 text-xs text-[#9D9488]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
            <span>
              © {new Date().getFullYear()} {settings.businessName}. Demonstration rates &amp; sample products are clearly labelled.
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="rounded border border-[#3A332C] bg-[#231F1B] px-2.5 py-1 text-[11px] text-[#EDE6DB]">Razorpay</span>
            <span className="rounded border border-[#3A332C] bg-[#231F1B] px-2.5 py-1 text-[11px] text-[#EDE6DB]">UPI</span>
            <span className="rounded border border-[#3A332C] bg-[#231F1B] px-2.5 py-1 text-[11px] text-[#EDE6DB]">Visa / Mastercard</span>
            <span className="rounded border border-[#3A332C] bg-[#231F1B] px-2.5 py-1 text-[11px] text-[#EDE6DB]">Net Banking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
