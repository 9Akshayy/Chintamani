"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gem,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { useStore } from "./StoreProvider";
import type {
  DemoBanner,
  DemoCategory,
  DemoMetalRate,
  DemoReview,
  DemoStoreLocation,
  SiteSettingsConfig,
} from "@/lib/demo-data";
import type { EnrichedProduct } from "@/lib/store";
import { ProductCard } from "./ProductCard";

interface HomeClientProps {
  settings: SiteSettingsConfig;
  banners: DemoBanner[];
  rates: DemoMetalRate[];
  categories: DemoCategory[];
  bestSellers: EnrichedProduct[];
  newArrivals: EnrichedProduct[];
  testimonials: DemoReview[];
  store: DemoStoreLocation | null;
}

const MAISON_DEPARTMENTS = [
  {
    key: "gold",
    tag: "BIS 916 Hallmarked",
    tagMr: "बीआयएस ९१६ हॉलमार्क",
    title: "22KT Heritage Gold",
    titleMr: "२२ कॅरेट सुवर्ण संग्रह",
    subtitle: "Bridal chokers, temple harams & everyday chains",
    subtitleMr: "वधू चोकर, टेम्पल हार व दैनंदिन चेन्स",
    href: "/jewellery/gold",
    image: "/images/uk-gold-choker.jpg",
  },
  {
    key: "diamond",
    tag: "IGI Certified VVS-EF",
    tagMr: "आयजीआय प्रमाणित हिरे",
    title: "18KT Natural Diamonds",
    titleMr: "१८ कॅरेट हिरे दागिने",
    subtitle: "Solitaire pendants, tennis bracelets & halo rings",
    subtitleMr: "सॉलिटेअर पेंडंट, टेनिस ब्रेसलेट व अंगठ्या",
    href: "/jewellery/diamond",
    image: "/images/uk-diamond-pendant.jpg",
  },
  {
    key: "silver",
    tag: "925 Sterling Silver",
    tagMr: "९२५ शुद्ध चांदी",
    title: "Fine Silverware",
    titleMr: "शुद्ध चांदी कलाकृती",
    subtitle: "Handcrafted payals, giftware & contemporary cuffs",
    subtitleMr: "नक्षीदार पैंजण, भेटवस्तू व आधुनिक कडे",
    href: "/jewellery/silver",
    image: "/images/uk-silver-anklet.jpg",
  },
  {
    key: "bullion",
    tag: "24KT & Pt 950",
    tagMr: "२४ कॅरेट व प्लॅटिनम",
    title: "Coins & Platinum",
    titleMr: "नाणी व प्लॅटिनम",
    subtitle: "999 embossed bullion coins & 950 platinum bands",
    subtitleMr: "९९९ शुद्ध सोन्याची नाणी व प्लॅटिनम बँड्स",
    href: "/jewellery/bullion",
    image: "/images/uk-gold-coins.jpg",
  },
];

const OCCASION_PILLS = [
  "Wedding Collection",
  "Bridal Jewellery",
  "Daily Wear",
  "Office Wear",
  "Festive Collection",
  "Anniversary Gifts",
];

type TabKey = "BEST" | "NEW" | "GOLD" | "DIAMOND";

export function HomeClient({
  settings,
  banners,
  categories,
  bestSellers,
  newArrivals,
  testimonials,
  store,
}: HomeClientProps) {
  const { lang } = useStore();
  const [bannerIndex, setBannerIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("BEST");
  const touchStartX = useRef<number | null>(null);
  const isMr = lang === "mr";

  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [banners.length, isPaused]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  }

  function handleTouchEnd(e: React.TouchEvent) {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null && banners.length > 1) {
      const delta = startX - endX;
      if (delta > 45) {
        setBannerIndex((prev) => (prev + 1) % banners.length);
      } else if (delta < -45) {
        setBannerIndex((prev) => (prev - 1 + banners.length) % banners.length);
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  }

  const activeBanner = banners[bannerIndex] ?? banners[0];

  const tabbedProducts = useMemo(() => {
    const combined = [...bestSellers, ...newArrivals];
    const uniqueMap = new Map<string, EnrichedProduct>();
    combined.forEach((p) => uniqueMap.set(p.id, p));
    const uniqueAll = Array.from(uniqueMap.values());

    if (activeTab === "NEW") return newArrivals.slice(0, 8);
    if (activeTab === "GOLD") {
      const gold = uniqueAll.filter((p) => p.metalType === "GOLD");
      return (gold.length ? gold : bestSellers).slice(0, 8);
    }
    if (activeTab === "DIAMOND") {
      const diamond = uniqueAll.filter((p) => p.metalType === "DIAMOND");
      return (diamond.length ? diamond : newArrivals).slice(0, 8);
    }
    return bestSellers.slice(0, 8);
  }, [activeTab, bestSellers, newArrivals]);

  return (
    <div className="bg-white pb-14 lg:pb-0">
      {/* SECTION 1: ASYMMETRIC SPLIT EDITORIAL HERO (BOND STREET MAISON FORMAT) */}
      {banners.length > 0 && activeBanner && (
        <section className="bg-[#FAF7F2] border-b border-[#EFE8DC] py-4 sm:py-7 lg:py-9">
          <div className="mx-auto max-w-7xl px-3 sm:px-4">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* Left 5 Columns: Crisp Ivory Editorial Copy + Slide Controls */}
              <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between rounded-3xl border border-[#E6DAC8] bg-white p-5 sm:p-8 shadow-sm">
                <div className="space-y-3 sm:space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#EFE8DC] bg-[#FAF7F2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C59B5F]" />
                    {isMr && activeBanner.subtitleMr
                      ? activeBanner.subtitleMr
                      : activeBanner.subtitle}
                  </div>

                  <h1 className="font-luxury text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] text-[#221F1B]">
                    {isMr && activeBanner.headlineMr
                      ? activeBanner.headlineMr
                      : activeBanner.headline}
                  </h1>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#6A6258]">
                    {isMr && activeBanner.descriptionMr
                      ? activeBanner.descriptionMr
                      : activeBanner.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Link
                      href={activeBanner.ctaLink}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#221F1B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#9A6F26]"
                    >
                      {isMr && activeBanner.ctaTextMr
                        ? activeBanner.ctaTextMr
                        : activeBanner.ctaText}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {activeBanner.secondaryCtaText && (
                      <Link
                        href={activeBanner.secondaryCtaLink || "/jewellery"}
                        className="inline-flex items-center rounded-full border border-[#C59B5F] bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#221F1B] transition hover:bg-[#EFE8DC]"
                      >
                        {isMr && activeBanner.secondaryCtaTextMr
                          ? activeBanner.secondaryCtaTextMr
                          : activeBanner.secondaryCtaText}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Editorial Slide Selector & Arrows */}
                {banners.length > 1 && (
                  <div className="mt-6 pt-4 border-t border-[#EFE8DC] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      {banners.map((b, idx) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBannerIndex(idx)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                            idx === bannerIndex
                              ? "bg-[#9A6F26] text-white"
                              : "bg-[#FAF7F2] text-[#6A6258] hover:bg-[#EFE8DC]"
                          }`}
                          aria-label={`Select slide ${idx + 1}`}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setBannerIndex(
                            (prev) => (prev - 1 + banners.length) % banners.length
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DAC8] text-[#221F1B] hover:border-[#C59B5F] hover:text-[#9A6F26]"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setBannerIndex((prev) => (prev + 1) % banners.length)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DAC8] text-[#221F1B] hover:border-[#C59B5F] hover:text-[#9A6F26]"
                        aria-label="Next slide"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right 7 Columns: Pure Unobstructed HD Sliding Showcase */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="lg:col-span-7 order-1 lg:order-2 relative h-[260px] sm:h-[380px] lg:h-[460px] w-full overflow-hidden rounded-3xl border border-[#E6DAC8] bg-white shadow-sm"
              >
                <div
                  className="flex h-full w-full transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${bannerIndex * 100}%)` }}
                >
                  {banners.map((banner) => (
                    <div key={banner.id} className="relative h-full w-full shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={banner.desktopImageUrl}
                        alt={isMr && banner.headlineMr ? banner.headlineMr : banner.headline}
                        className={`h-full w-full object-cover ${
                          banner.desktopImageUrl.includes("bride")
                            ? "object-[50%_15%]"
                            : "object-center"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {/* Subtle Bottom Slide Indicator */}
                {banners.length > 1 && (
                  <div className="absolute bottom-3.5 right-4 flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-sm">
                    {banners.map((b, idx) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBannerIndex(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === bannerIndex ? "w-5 bg-[#F2D399]" : "w-1.5 bg-white/60"
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: 4 TALL MAISON DEPARTMENT PORTRAITS (UK LUXURY GRID) */}
      <section className="bg-white py-10 sm:py-14 border-b border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "विशेष सुवर्ण विभाग" : "The Jewellery House"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {isMr ? "धातू व शुद्धतेनुसार विभाग" : "Shop By Fine Metal"}
              </h2>
            </div>
            <Link
              href="/jewellery"
              className="text-xs sm:text-sm font-semibold text-[#9A6F26] hover:text-[#221F1B] inline-flex items-center gap-1"
            >
              {isMr ? "संपूर्ण दालन पहा" : "View Full Catalog"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {MAISON_DEPARTMENTS.map((dept) => (
              <Link
                key={dept.key}
                href={dept.href}
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] bg-[#FAF7F2] aspect-[3/4]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dept.image}
                  alt={isMr ? dept.titleMr : dept.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-5 sm:left-5 sm:right-5 text-white">
                  <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2D399]">
                    {isMr ? dept.tagMr : dept.tag}
                  </p>
                  <h3 className="mt-0.5 font-luxury text-lg sm:text-2xl font-semibold leading-tight">
                    {isMr ? dept.titleMr : dept.title}
                  </h3>
                  <p className="mt-1 hidden sm:block text-xs text-white/80 line-clamp-2">
                    {isMr ? dept.subtitleMr : dept.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE TABBED JEWELLERY SHOWCASE */}
      <section className="py-10 sm:py-14 bg-[#FAF7F2]/60 border-b border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "निवडक डिझाईन्स" : "Curated Atelier Showcase"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {isMr ? "लोकप्रिय आणि नवे दागिने" : "Signature & Latest Pieces"}
              </h2>
            </div>

            {/* Interactive Maison Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {[
                { key: "BEST" as TabKey, label: isMr ? "बेस्ट सेलर्स" : "Best Sellers" },
                { key: "NEW" as TabKey, label: isMr ? "नवे आगमन" : "New Arrivals" },
                { key: "GOLD" as TabKey, label: isMr ? "२२ कॅरेट सोने" : "22KT Gold" },
                { key: "DIAMOND" as TabKey, label: isMr ? "१८ कॅरेट हिरे" : "18KT Diamond" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeTab === tab.key
                      ? "bg-[#221F1B] text-white shadow-sm"
                      : "border border-[#E6DAC8] bg-white text-[#5C5349] hover:border-[#C59B5F] hover:text-[#221F1B]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {tabbedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-7 text-center">
            <Link
              href="/jewellery"
              className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F] bg-white px-6 py-2.5 text-xs font-semibold text-[#221F1B] transition hover:bg-[#C59B5F] hover:text-white"
            >
              {isMr ? "सर्व दागिने पहा" : "Explore Complete Collection"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3B: SWISS ATELIER — MEN'S DIAMOND & COUPLE GOLD RINGS */}
      <section className="py-10 sm:py-14 bg-[#FAF7F2] border-b border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "स्विस शैलीतील विशेष अंगठ्या" : "Geneva & Zurich Inspired Precision"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {isMr
                  ? "पुरुषांच्या हिऱ्याच्या अंगठ्या व कपल गोल्ड रिंग्ज"
                  : "Swiss Atelier: Men's Diamond & Couple Gold Rings"}
              </h2>
            </div>
            <Link
              href="/jewellery?q=Swiss"
              className="text-xs sm:text-sm font-semibold text-[#9A6F26] hover:text-[#221F1B] inline-flex items-center gap-1"
            >
              {isMr ? "स्विस संग्रह पहा" : "View Swiss Edit"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {/* Men's Diamond Ring Card */}
            <Link
              href="/product/geneva-18kt-mens-solitaire-diamond-ring"
              className="group grid overflow-hidden rounded-3xl border border-[#E6DAC8] bg-white sm:grid-cols-2 items-stretch shadow-sm hover:border-[#C59B5F] transition"
            >
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#FAF7F2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/swiss-mens-diamond-ring.jpg"
                  alt="Geneva 18KT Men's Solitaire Diamond Ring"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:p-6">
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-[#FAF7F2] border border-[#EFE8DC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6F26]">
                    {isMr ? "१८ कॅरेट हिरे • पुरुष" : "18KT Men's Diamond"}
                  </span>
                  <h3 className="font-luxury text-xl sm:text-2xl font-semibold text-[#221F1B] group-hover:text-[#9A6F26]">
                    {isMr
                      ? "जिनिव्हा सॉलिटेअर डायमंड रिंग"
                      : "Geneva Solitaire & Channel Rings"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6A6258]">
                    {isMr
                      ? "सॅटिन-ब्रश केलेले १८ कॅरेट सोने आणि फ्लश-सेट IGI प्रमाणित नैसर्गिक हिरे."
                      : "Architectural satin-brushed 18KT gold with mirror-chamfered bevels and flush-set EF-VVS natural diamonds."}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#221F1B] group-hover:text-[#9A6F26]">
                  {isMr ? "डिझाईन पहा" : "Inspect Ring"} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            {/* Couple Gold Ring Card */}
            <Link
              href="/product/zurich-22kt-swiss-cut-couple-gold-ring-pair"
              className="group grid overflow-hidden rounded-3xl border border-[#E6DAC8] bg-white sm:grid-cols-2 items-stretch shadow-sm hover:border-[#C59B5F] transition"
            >
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#FAF7F2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/swiss-couple-gold-rings.jpg"
                  alt="Zurich 22KT Swiss-Cut Couple Gold Ring Pair"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:p-6">
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-[#FAF7F2] border border-[#EFE8DC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6F26]">
                    {isMr ? "२२ कॅरेट कपल बँड्स" : "22KT Couple Gold Pair"}
                  </span>
                  <h3 className="font-luxury text-xl sm:text-2xl font-semibold text-[#221F1B] group-hover:text-[#9A6F26]">
                    {isMr
                      ? "झुरिच स्विस-कट कपल गोल्ड रिंग्ज"
                      : "Zurich Swiss-Cut Couple Bands"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6A6258]">
                    {isMr
                      ? "लग्न व साखरपुड्यासाठी मॅचिंग हिज अँड हर्स २२ कॅरेट स्विस-फिनिश सुवर्ण बँड्स."
                      : "Matched His & Hers 22KT comfort-fit wedding bands with satin centers, chamfered rims, and diamond accents."}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#221F1B] group-hover:text-[#9A6F26]">
                  {isMr ? "जोडी पहा" : "Explore Couple Pair"} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: MAGAZINE BENTO LOOKBOOK & CATEGORY/OCCASION DIRECTORY */}
      <section className="py-10 sm:py-14 bg-white border-b border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "समारंभ आणि लूकबुक" : "The Lookbook & Occasions"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {isMr ? "कारागिरी आणि प्रसंगानुसार निवड" : "Crafted For Every Milestone"}
              </h2>
            </div>
            <Link
              href="/collections"
              className="text-xs sm:text-sm font-semibold text-[#9A6F26] hover:text-[#221F1B] inline-flex items-center gap-1"
            >
              {isMr ? "कलेक्शन पहा" : "All Collections"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 12-Col Bento Photo Grid */}
          <div className="grid gap-3.5 sm:gap-4 md:grid-cols-12">
            <Link
              href="/jewellery?occasion=Bridal%20Jewellery"
              className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/uk-bridal-set.jpg"
                alt="22KT Royal Bridal Necklace Set"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F2D399]">Bridal Atelier</p>
                <h3 className="font-luxury text-2xl font-semibold">Royal Wedding Finery</h3>
              </div>
            </Link>

            <div className="md:col-span-7 grid grid-cols-2 gap-3.5 sm:gap-4">
              <Link
                href="/jewellery?category=gold-earrings"
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] aspect-[16/11]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-gold-earrings.jpg"
                  alt="22KT Filigree Earrings"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#F2D399]">Jali Filigree</p>
                  <h3 className="font-luxury text-lg sm:text-xl font-semibold">Chandbalis & Jhumkas</h3>
                </div>
              </Link>

              <Link
                href="/jewellery?category=gold-chains"
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] aspect-[16/11]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-gold-chain.jpg"
                  alt="22KT Italian Gold Chains"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#F2D399]">Italian & Rope</p>
                  <h3 className="font-luxury text-lg sm:text-xl font-semibold">Everyday Gold Chains</h3>
                </div>
              </Link>

              <Link
                href="/jewellery?category=bracelets"
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] aspect-[16/11]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-gold-bracelet.jpg"
                  alt="22KT Bangles and Diamond Bracelets"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#F2D399]">Wristwear</p>
                  <h3 className="font-luxury text-lg sm:text-xl font-semibold">Kangan & Tennis Edits</h3>
                </div>
              </Link>

              <Link
                href="/jewellery?category=mens-jewellery"
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] aspect-[16/11]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-mens-kada.jpg"
                  alt="Men's 22KT Gold Kada"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#F2D399]">Men&apos;s Edit</p>
                  <h3 className="font-luxury text-lg sm:text-xl font-semibold">Signature Gold Kadas</h3>
                </div>
              </Link>
            </div>
          </div>

          {/* Quick Category & Occasion Pill Directory */}
          <div className="rounded-2xl border border-[#EFE8DC] bg-[#FAF7F2] p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6F26] mr-1">
                {isMr ? "विभाग:" : "Categories:"}
              </span>
              {categories.slice(0, 10).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/jewellery?category=${cat.slug}`}
                  className="rounded-full border border-[#E6DAC8] bg-white px-3 py-1 text-xs font-medium text-[#221F1B] hover:border-[#C59B5F] hover:text-[#9A6F26]"
                >
                  {isMr && cat.nameMr ? cat.nameMr : cat.name}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-[#E6DAC8] pt-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A6F26] mr-1">
                {isMr ? "प्रसंग:" : "Occasions:"}
              </span>
              {OCCASION_PILLS.map((occ) => (
                <Link
                  key={occ}
                  href={`/jewellery?occasion=${encodeURIComponent(occ)}`}
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#6A6258] border border-transparent hover:border-[#C59B5F] hover:text-[#221F1B]"
                >
                  {occ}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: BESPOKE CONSULTATIONS & 4 MAISON PROMISES */}
      <section className="py-10 sm:py-14 bg-[#FAF7F2]/50 border-b border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 space-y-8">
          <div className="grid overflow-hidden rounded-3xl border border-[#E6DAC8] bg-white lg:grid-cols-12 items-stretch shadow-sm">
            <div className="lg:col-span-6 relative min-h-[240px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-temple-heritage.jpg"
                alt="Bespoke Gold Craftsmanship"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center p-6 sm:p-10 space-y-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "खास वैयक्तिक सेवा" : "Bespoke Atelier"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-4xl font-semibold text-[#221F1B] leading-tight">
                {isMr
                  ? "तुमच्या पसंतीचा दागिना घडवून घ्या"
                  : "Bespoke & Bridal Consultations"}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#6A6258]">
                {isMr
                  ? "लग्नसराईचे वधू संच आणि कस्टम डिझाइन्ससाठी अहिल्यानगर शोरूममध्ये वैयक्तिक भेट बुक करा."
                  : "Collaborate with our master goldsmiths for custom bridal sets, tailored sizing, and heirloom redesigns with complete transparency on net weight and making."}
              </p>
              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                    "Hello Chintamani Jewellers, I would like to book a private showroom / bespoke jewellery consultation."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#221F1B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9A6F26]"
                >
                  {isMr ? "सल्लामसलत बुक करा" : "Book Consultation"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/digital-gold"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#9A6F26] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#7A5110]"
                >
                  {isMr ? "डिजिटल गोल्ड खरेदी करा" : "Buy 24KT Digital Gold"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/gold-saving-scheme"
                  className="inline-flex items-center rounded-full border border-[#C59B5F] bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold text-[#221F1B] hover:bg-[#EFE8DC]"
                >
                  {isMr ? "सुवर्ण संचय योजना" : "Gold Saving Scheme"}
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Award,
                title: isMr ? "शुद्धता व हॉलमार्क" : "Hallmarked Purity",
                sub: isMr ? "२२ व १८ कॅरेट अचूक वजन" : "Verified 22KT & 18KT clarity",
              },
              {
                icon: Sparkles,
                title: isMr ? "पारदर्शक दरपत्रक" : "Transparent Billing",
                sub: isMr ? "घडणावळ व जीएसटी स्पष्ट" : "Weight + Making + 3% GST",
              },
              {
                icon: ShieldCheck,
                title: isMr ? "विमाकृत सुरक्षित डिलिव्हरी" : "Insured Delivery",
                sub: isMr ? "सीलबंद पॅकिंग व ट्रॅकिंग" : "Tamper-evident & AWB tracked",
              },
              {
                icon: Gem,
                title: isMr ? "कस्टम डिझाईन सेवा" : "Bespoke Craft",
                sub: isMr ? "मापानुसार वधू दागिने" : "Tailored bridal & custom sizing",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 rounded-2xl border border-[#EFE8DC] bg-white p-3.5 sm:p-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] border border-[#C59B5F]/40 text-[#9A6F26]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-luxury text-base sm:text-lg font-semibold text-[#221F1B] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#6A6258] truncate">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: FLAGSHIP SHOWROOM & CLIENT REFLECTIONS */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 space-y-8">
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[#E6DAC8] bg-[#FAF7F2] shadow-sm aspect-[16/10] lg:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/uk-showroom.jpg"
                alt="Chintamani Jewellers Flagship Showroom"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-4 rounded-3xl border border-[#E6DAC8] bg-[#FAF7F2] p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                  {isMr ? "आमचे सुवर्णदालन" : "The House & Flagship"}
                </p>
                <h2 className="font-luxury text-2xl sm:text-3xl font-semibold text-[#221F1B] leading-tight">
                  {isMr ? "चिंतामणी ज्वेलर्स, अहिल्यानगर" : "Visit Our Flagship"}
                </h2>
                <p className="text-xs leading-relaxed text-[#6A6258]">
                  {isMr
                    ? "शुद्धता, पारदर्शक वजन आणि वैयक्तिक सेवा या मूल्यांवर उभारलेला आमचा विश्वासार्ह सुवर्णवारसा."
                    : "Experience 22KT bridal sets, filigree artistry, and transparent pricing in person."}
                </p>
                {store && (
                  <div className="pt-2 space-y-2 text-xs text-[#5C5349] border-t border-[#E6DAC8]">
                    <p className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-[#9A6F26] mt-0.5" />
                      <span>
                        {store.addressLine}, {store.city} – {store.pinCode}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-[#9A6F26]" />
                      <a href={`tel:${store.phone}`} className="font-medium hover:text-[#9A6F26]">
                        {store.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-[#9A6F26]" />
                      <span>{store.openingHours}</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {store && (
                  <a
                    href={store.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#221F1B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#9A6F26]"
                  >
                    {isMr ? "दिशा पहा" : "Directions"} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-[#C59B5F] bg-white px-4 py-2 text-xs font-semibold text-[#221F1B] hover:bg-[#EFE8DC]"
                >
                  {isMr ? "आमची गोष्ट" : "Our Story"}
                </Link>
              </div>
            </div>

            {store && (
              <div className="lg:col-span-3 overflow-hidden rounded-3xl border border-[#E6DAC8] bg-white shadow-sm min-h-[220px]">
                <iframe
                  title={store.name}
                  src={store.mapEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          <div className="grid gap-3.5 sm:gap-5 grid-cols-1 md:grid-cols-3">
            {testimonials.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-[#E6DAC8] bg-[#FAF7F2]/60 p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#C59B5F]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    {rev.city && (
                      <span className="text-[10px] text-[#6A6258]">{rev.city}</span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C5349] line-clamp-3">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[#E6DAC8] text-xs font-semibold text-[#221F1B]">
                  {rev.customerName}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
