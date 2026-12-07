"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import type { SiteSettingsConfig } from "@/lib/demo-data";
import { useStore } from "./StoreProvider";

const GALLERY_TILES = [
  { src: "/images/uk-gold-choker.jpg", alt: "22KT Bridal Choker", href: "/jewellery/gold" },
  { src: "/images/uk-bridal-set.jpg", alt: "18KT Rose Gold Diamond Set", href: "/jewellery/diamond" },
  { src: "/images/uk-mens-kada.jpg", alt: "22KT Men's Kada & Signet", href: "/jewellery?category=bracelets" },
  { src: "/images/uk-silver-anklet.jpg", alt: "925 Sterling Silver Payal", href: "/jewellery/silver" },
  { src: "/images/uk-gold-earrings.jpg", alt: "22KT Filigree Jhumkas", href: "/jewellery?category=gold-earrings" },
  { src: "/images/uk-diamond-pendant.jpg", alt: "18KT Solitaire Diamonds", href: "/jewellery/diamond" },
];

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
    <footer className="border-t border-[#E6DAC8] bg-[#FAF7F2] text-[#221F1B] pb-24 lg:pb-8">
      {/* 1. Visual Atelier Lookbook Strip */}
      <div className="border-b border-[#EFE8DC] bg-white py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9A6F26]">
                {isMr ? "अ‍ॅटेलिअर गॅलरी" : "From The Atelier"}
              </p>
              <h3 className="font-luxury text-2xl sm:text-3xl font-semibold text-[#221F1B]">
                {isMr ? "निवडक सुवर्ण आणि हिऱ्यांच्या कलाकृती" : "Curated Craftsmanship Gallery"}
              </h3>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6F26] hover:text-[#221F1B]"
            >
              {isMr ? "सर्व कलेक्शन पहा" : "View All Collections"}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3.5">
            {GALLERY_TILES.map((tile) => (
              <Link
                key={tile.src}
                href={tile.href}
                className="group relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl border border-[#EFE8DC] bg-[#FAF7F2]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Light Champagne Editorial Cards: Inner Circle + Showroom Concierge */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-8">
        <div className="grid gap-5 md:grid-cols-2 mb-10">
          {/* Newsletter Card */}
          <div className="rounded-3xl border border-[#E6DAC8] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-xs">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "चिंतामणी विशेष क्लब" : "The Chintamani Inner Circle"}
              </p>
              <h4 className="mt-1 font-luxury text-2xl font-semibold text-[#221F1B]">
                {isMr
                  ? "नवीन डिझाइन्स आणि दर थेट ईमेलवर मिळवा"
                  : "Private Previews & Daily Rate Highlights"}
              </h4>
            </div>
            <div className="mt-4">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isMr ? "तुमचा ईमेल पत्ता" : "Enter your email address"}
                  className="flex-1 rounded-full border border-[#E2D6C3] bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#221F1B] placeholder:text-[#8A8074] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#221F1B] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#9A6F26] transition-colors"
                >
                  {isMr ? "जॉईन करा" : "Subscribe"}
                </button>
              </form>
              {status && (
                <p className="mt-2 text-xs font-medium text-emerald-700">{status}</p>
              )}
            </div>
          </div>

          {/* Showroom & Direct Concierge Card */}
          <div className="rounded-3xl border border-[#E6DAC8] bg-white p-6 sm:p-7 flex flex-col justify-between shadow-xs">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={settings.logoUrl || "/images/brand-crest.svg"}
                alt={settings.businessName}
                className="h-10 w-10 rounded-full border border-[#C59B5F]/50 bg-[#FAF7F2] p-1"
              />
              <div>
                <h4 className="font-luxury text-2xl font-semibold text-[#221F1B]">
                  {settings.businessName}
                </h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A6F26]">
                  {settings.tagline}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 text-xs text-[#5C5349]">
              <p className="flex items-start gap-2 sm:col-span-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#9A6F26] mt-0.5" />
                <span>{settings.address}</span>
              </p>
              <a href={`tel:${settings.phone}`} className="flex items-center gap-2 hover:text-[#9A6F26] font-medium">
                <Phone className="h-4 w-4 shrink-0 text-[#9A6F26]" />
                <span>{settings.phone}</span>
              </a>
              <a href={`mailto:${settings.email}`} className="flex items-center gap-2 hover:text-[#9A6F26] truncate">
                <Mail className="h-4 w-4 shrink-0 text-[#9A6F26]" />
                <span className="truncate">{settings.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3. Single-Row Clean 4-Column Navigation Links */}
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4 border-t border-[#E6DAC8] pt-8">
          <div>
            <h5 className="font-luxury text-lg font-semibold text-[#9A6F26] mb-3">
              {isMr ? "दागिने" : "Fine Jewellery"}
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5C5349]">
              <li><Link href="/jewellery/gold" className="hover:text-[#9A6F26]">22KT Gold Jewellery</Link></li>
              <li><Link href="/jewellery/diamond" className="hover:text-[#9A6F26]">18KT Diamond Jewellery</Link></li>
              <li><Link href="/jewellery/silver" className="hover:text-[#9A6F26]">925 Silver Jewellery</Link></li>
              <li><Link href="/jewellery/platinum" className="hover:text-[#9A6F26]">950 Platinum Jewellery</Link></li>
              <li><Link href="/jewellery/bullion" className="hover:text-[#9A6F26]">24KT Coins &amp; Bullion</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-luxury text-lg font-semibold text-[#9A6F26] mb-3">
              {isMr ? "कलेक्शन व सेवा" : "The House"}
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5C5349]">
              <li><Link href="/collections" className="hover:text-[#9A6F26]">Signature Collections</Link></li>
              <li><Link href="/about" className="hover:text-[#9A6F26]">About Our Heritage</Link></li>
              <li><Link href="/store-locator" className="hover:text-[#9A6F26]">Ahilyanagar Showroom</Link></li>
              <li><Link href="/contact" className="hover:text-[#9A6F26]">Book Consultation</Link></li>
              <li><Link href="/admin" className="hover:text-[#9A6F26]">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-luxury text-lg font-semibold text-[#9A6F26] mb-3">
              {isMr ? "ग्राहक मार्गदर्शन" : "Client Guides"}
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5C5349]">
              <li><Link href="/guides/jewellery-care" className="hover:text-[#9A6F26]">Jewellery Care Guide</Link></li>
              <li><Link href="/guides/ring-size" className="hover:text-[#9A6F26]">Ring Size Guide</Link></li>
              <li><Link href="/guides/gold-purity" className="hover:text-[#9A6F26]">Gold Purity Guide</Link></li>
              <li><Link href="/guides/diamond" className="hover:text-[#9A6F26]">Diamond 4Cs Guide</Link></li>
              <li><Link href="/faq" className="hover:text-[#9A6F26]">Pricing &amp; Order FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-luxury text-lg font-semibold text-[#9A6F26] mb-3">
              {isMr ? "नियम व धोरणे" : "Policies & Connect"}
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5C5349]">
              <li><Link href="/policies/shipping" className="hover:text-[#9A6F26]">Insured Shipping</Link></li>
              <li><Link href="/policies/returns" className="hover:text-[#9A6F26]">Returns &amp; Exchanges</Link></li>
              <li><Link href="/policies/refund" className="hover:text-[#9A6F26]">Refund Policy</Link></li>
              <li><Link href="/policies/privacy" className="hover:text-[#9A6F26]">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="hover:text-[#9A6F26]">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        {/* 4. Bottom Copyright & Payment Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E6DAC8] pt-6 text-xs text-[#6A6258]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <ShieldCheck className="h-4 w-4 text-[#9A6F26]" />
            <span>
              © {new Date().getFullYear()} {settings.businessName}. Demonstration rates &amp; sample products are clearly labelled.
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#E2D6C3] bg-white px-3 py-1 text-[11px] font-medium text-[#221F1B] hover:border-[#C59B5F]"
            >
              Instagram
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#E2D6C3] bg-white px-3 py-1 text-[11px] font-medium text-[#221F1B] hover:border-[#C59B5F]"
            >
              WhatsApp
            </a>
            <span className="rounded-full border border-[#EFE8DC] bg-white px-2.5 py-1 text-[11px]">Razorpay • UPI • Cards</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
