"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gem,
  HeartHandshake,
  Mail,
  MapPin,
  Minus,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { formatINR } from "@/lib/pricing";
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

const OCCASIONS = [
  { name: "Wedding Collection", subtitle: "Heirloom sets & bridal finery", image: "/images/hero-bridal.jpg" },
  { name: "Bridal Jewellery", subtitle: "Regal chokers, harams & kangan", image: "/images/cat-gold-necklace.jpg" },
  { name: "Daily Wear", subtitle: "Featherlight gold & diamond staples", image: "/images/uk-gold-chain.jpg" },
  { name: "Office Wear", subtitle: "Minimalist rings, pendants & cuffs", image: "/images/uk-diamond-pendant.jpg" },
  { name: "Festive Collection", subtitle: "Auspicious Diwali & Akshaya Tritiya", image: "/images/uk-gold-earrings.jpg" },
  { name: "Traditional Jewellery", subtitle: "Heritage Maharashtrian & filigree karigari", image: "/images/cat-bangles.jpg" },
  { name: "Anniversary Gifts", subtitle: "Solitaires & 950 platinum bands", image: "/images/uk-platinum-band.jpg" },
  { name: "Birthday Gifts", subtitle: "Thoughtful keepsakes in gold & silver", image: "/images/uk-gold-bracelet.jpg" },
];

const FEATURED_COLLECTIONS = [
  {
    name: "Jali & Filigree Gold",
    desc: "Intricate 22KT openwork chandbalis, jhumkas & heritage harams.",
    href: "/jewellery?collection=Traditional",
    image: "/images/uk-gold-earrings.jpg",
  },
  {
    name: "Diamond Solitaires",
    desc: "Brilliant-cut 18KT solitaire pendants, rings & fine bracelets.",
    href: "/jewellery?collection=Diamond",
    image: "/images/uk-diamond-pendant.jpg",
  },
  {
    name: "Italian & Spiga Chains",
    desc: "22KT herringbone, rope & box chains crafted for everyday poise.",
    href: "/jewellery?category=gold-chains",
    image: "/images/uk-gold-chain.jpg",
  },
  {
    name: "Bridal & Kangan Edit",
    desc: "Bespoke bridal sets and hand-carved screw-clasp kangan bangles.",
    href: "/jewellery?collection=Bridal",
    image: "/images/cat-bangles.jpg",
  },
  {
    name: "24KT Bullion & Coins",
    desc: "999 purity embossed gold & silver coins for auspicious gifting.",
    href: "/jewellery/bullion",
    image: "/images/uk-gold-coins.jpg",
  },
];

export function HomeClient({
  settings,
  banners,
  rates,
  categories,
  bestSellers,
  newArrivals,
  testimonials,
  store,
}: HomeClientProps) {
  const { lang, setRatesOpen } = useStore();
  const [bannerIndex, setBannerIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const isMr = lang === "mr";

  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 4500);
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

  async function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    setNewsletterStatus(null);
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newsletterEmail }),
    });
    const data = await res.json();
    if (res.ok) {
      setNewsletterStatus(data.message);
      setNewsletterEmail("");
    } else {
      setNewsletterStatus(data.error || "Unable to subscribe");
    }
  }

  return (
    <div className="bg-white pb-14 lg:pb-0">
      {/* SECTION 1: FULL-WIDTH AUTO-SLIDING HERO BANNER CAROUSEL */}
      {banners.length > 0 && (
        <section className="bg-[#FAF7F2] pt-2 sm:pt-3 pb-3 sm:pb-4">
          <div className="mx-auto max-w-7xl px-2.5 sm:px-4">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative h-[230px] sm:h-[360px] md:h-[430px] lg:h-[480px] xl:h-[520px] w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-sm border border-[#EFE8DC]"
            >
              {/* Horizontal Sliding Track */}
              <div
                className="flex h-full w-full transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${bannerIndex * 100}%)` }}
              >
                {banners.map((banner, idx) => (
                  <div
                    key={banner.id}
                    className="relative h-full w-full shrink-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={banner.desktopImageUrl}
                      alt={isMr && banner.headlineMr ? banner.headlineMr : banner.headline}
                      className={`h-full w-full object-cover ${
                        banner.desktopImageUrl.includes("bride")
                          ? "object-[50%_14%]"
                          : "object-center"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    <div className="absolute bottom-6 left-4 right-4 sm:bottom-9 sm:left-16 sm:right-16 max-w-xl text-white">
                      <p className="text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2D399]">
                        {isMr && banner.subtitleMr ? banner.subtitleMr : banner.subtitle}
                      </p>
                      {idx === 0 ? (
                        <h1 className="mt-0.5 sm:mt-1 font-luxury text-xl sm:text-3xl md:text-4xl font-semibold leading-tight drop-shadow">
                          {isMr && banner.headlineMr ? banner.headlineMr : banner.headline}
                        </h1>
                      ) : (
                        <h2 className="mt-0.5 sm:mt-1 font-luxury text-xl sm:text-3xl md:text-4xl font-semibold leading-tight drop-shadow">
                          {isMr && banner.headlineMr ? banner.headlineMr : banner.headline}
                        </h2>
                      )}
                      <p className="mt-1 hidden sm:block text-xs sm:text-sm text-white/90 max-w-md line-clamp-2">
                        {isMr && banner.descriptionMr ? banner.descriptionMr : banner.description}
                      </p>
                      <div className="mt-2.5 sm:mt-3.5 flex flex-wrap items-center gap-2">
                        <Link
                          href={banner.ctaLink}
                          className="inline-flex items-center gap-1 rounded-full bg-[#C59B5F] px-4 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white hover:bg-[#A67C42]"
                        >
                          {isMr && banner.ctaTextMr ? banner.ctaTextMr : banner.ctaText}
                          <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </Link>
                        {banner.secondaryCtaText && (
                          <Link
                            href={banner.secondaryCtaLink || "/jewellery"}
                            className="inline-flex items-center rounded-full border border-white/70 bg-black/30 px-4 py-1.5 sm:px-5 sm:py-2 text-[11px] sm:text-xs font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#221F1B]"
                          >
                            {isMr && banner.secondaryCtaTextMr
                              ? banner.secondaryCtaTextMr
                              : banner.secondaryCtaText}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Left / Right Circular Gold Arrow Controls */}
              {banners.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setBannerIndex(
                        (prev) => (prev - 1 + banners.length) % banners.length
                      )
                    }
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#9A6F26]/75 text-white backdrop-blur-sm transition hover:bg-[#9A6F26]"
                    aria-label="Previous banner"
                  >
                    <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setBannerIndex((prev) => (prev + 1) % banners.length)
                    }
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#9A6F26]/75 text-white backdrop-blur-sm transition hover:bg-[#9A6F26]"
                    aria-label="Next banner"
                  >
                    <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                </>
              )}

              {/* Centered Dot Indicators */}
              {banners.length > 1 && (
                <div className="absolute bottom-2.5 sm:bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 sm:gap-2">
                  {banners.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBannerIndex(idx)}
                      className={`h-2 sm:h-2.5 rounded-full transition-all ${
                        idx === bannerIndex
                          ? "w-5 sm:w-6 bg-[#C59B5F]"
                          : "w-2 sm:w-2.5 bg-white/60 hover:bg-white"
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CIRCULAR CATEGORY STRIP (Right Below Hero) */}
      <section className="border-b border-[#EFE8DC] bg-[#FAF7F2] py-4 sm:py-6">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex items-start gap-4 sm:gap-6 overflow-x-auto pb-2 no-scrollbar justify-start lg:justify-between snap-x">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                href={`/jewellery?category=${cat.slug}`}
                className="group flex shrink-0 flex-col items-center text-center w-18 sm:w-24 snap-start"
              >
                <div className="h-16 w-16 sm:h-22 sm:w-22 overflow-hidden rounded-full border-2 border-[#EFE8DC] bg-white p-0.5 shadow-sm transition-all duration-300 group-hover:border-[#C59B5F] group-hover:scale-105 active:scale-95">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <span className="mt-1.5 text-[11px] sm:text-xs leading-tight font-medium text-[#221F1B] group-hover:text-[#9A6F26] line-clamp-2">
                  {isMr && cat.nameMr ? cat.nameMr : cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: UK-INSPIRED 22KT GOLD EDITORIAL SHOWCASE */}
      <section className="bg-white py-10 sm:py-14 border-b border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 sm:mb-8">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "विशेष सुवर्ण कलाकृती" : "Signature Craftsmanship"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {isMr
                  ? "ब्रिटिश-भारतीय शैलीतील २२ कॅरेट सुवर्ण संग्रह"
                  : "Curated 22KT Gold & Fine Diamond Edits"}
              </h2>
            </div>
            <Link
              href="/collections"
              className="text-xs sm:text-sm font-semibold text-[#9A6F26] hover:text-[#221F1B] inline-flex items-center gap-1"
            >
              {isMr ? "सर्व कलेक्शन पहा" : "Explore All Edits"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-12">
            {/* Large Left Editorial Card */}
            <Link
              href="/jewellery?category=gold-earrings"
              className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] md:col-span-6 aspect-[16/10] sm:aspect-[16/11]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/uk-gold-earrings.jpg"
                alt="22KT Jali Filigree Chandbalis and Jhumkas"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F2D399]">
                  {isMr ? "जाली आणि फिलिग्री कारागिरी" : "22KT Jali & Filigree Art"}
                </p>
                <h3 className="mt-1 font-luxury text-2xl sm:text-3xl font-semibold">
                  {isMr ? "नक्षीदार चांदबाली व झुमके" : "Handcrafted Chandbalis & Jhumkas"}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#F2D399]">
                  {isMr ? "संग्रह पहा" : "Discover Filigree"} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            {/* Right 2-Card Stack */}
            <div className="grid gap-4 sm:gap-5 md:col-span-6 sm:grid-cols-2">
              <Link
                href="/jewellery?category=gold-chains"
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] aspect-square"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-gold-chain.jpg"
                  alt="22KT Italian Herringbone and Rope Gold Chains"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#F2D399]">
                    {isMr ? "इटालियन व स्पिगा चेन्स" : "22KT Herringbone & Rope"}
                  </p>
                  <h3 className="mt-0.5 font-luxury text-xl font-semibold">
                    {isMr ? "सोन्याच्या चेन" : "Contemporary Gold Chains"}
                  </h3>
                </div>
              </Link>

              <Link
                href="/jewellery?category=bracelets"
                className="group relative overflow-hidden rounded-2xl border border-[#EFE8DC] aspect-square"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/uk-gold-bracelet.jpg"
                  alt="22KT Hinged Oval Bangle and Diamond Tennis Bracelet"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#F2D399]">
                    {isMr ? "कंगण व टेनिस ब्रेसलेट" : "22KT Cuffs & Tennis Edits"}
                  </p>
                  <h3 className="mt-0.5 font-luxury text-xl font-semibold">
                    {isMr ? "ब्रेसलेट व बांगड्या" : "Modern Wristwear"}
                  </h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SHOP BY CATEGORY (All 12 Categories) */}
      <section className="py-10 sm:py-16 bg-[#FAF7F2]/50">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C42]">
              Curated Categories
            </p>
            <h2 className="mt-1 font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
              {isMr ? "विभागानुसार खरेदी करा" : "Shop By Category"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/jewellery?category=${cat.slug}`}
                className="group overflow-hidden rounded-xl sm:rounded-2xl border border-[#EFE8DC] bg-white p-2.5 sm:p-3 text-center transition-all hover:-translate-y-0.5 hover:border-[#C59B5F] hover:shadow-sm"
              >
                <div className="aspect-square overflow-hidden rounded-lg sm:rounded-xl bg-[#FAF7F2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.imageUrl}
                    alt={isMr && cat.nameMr ? cat.nameMr : cat.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2 sm:mt-3 font-luxury text-sm sm:text-lg font-semibold text-[#221F1B] group-hover:text-[#A67C42] truncate">
                  {isMr && cat.nameMr ? cat.nameMr : cat.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: BEST SELLERS (2-Column Mobile Grid) */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex items-end justify-between mb-5 sm:mb-8">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C42]">
                Customer Favourites
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                Best Sellers
              </h2>
            </div>
            <Link
              href="/jewellery?sort=best_sellers"
              className="text-xs sm:text-sm font-medium text-[#A67C42] hover:text-[#221F1B] inline-flex items-center gap-1"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SHOP BY OCCASION */}
      <section className="py-10 sm:py-16 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C42]">
              Celebrate Every Milestone
            </p>
            <h2 className="mt-1 font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
              Shop By Occasion
            </h2>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {OCCASIONS.map((occ) => (
              <Link
                key={occ.name}
                href={`/jewellery?occasion=${encodeURIComponent(occ.name)}`}
                className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-[#EFE8DC] bg-white p-3 sm:p-4 flex items-center gap-3.5 hover:border-[#C59B5F] hover:shadow-sm transition-all"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={occ.image}
                  alt={occ.name}
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-cover shrink-0 border border-[#EFE8DC]"
                />
                <div className="min-w-0">
                  <h3 className="font-luxury text-base sm:text-lg font-semibold text-[#221F1B] group-hover:text-[#A67C42] truncate">
                    {occ.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#6A6258] truncate">{occ.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: NEW ARRIVALS (2-Column Mobile Grid) */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="flex items-end justify-between mb-5 sm:mb-8">
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C42]">
                Fresh From Atelier
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/jewellery?sort=newest"
              className="text-xs sm:text-sm font-medium text-[#A67C42] hover:text-[#221F1B] inline-flex items-center gap-1"
            >
              Explore New <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FEATURED COLLECTIONS */}
      <section className="py-10 sm:py-16 bg-[#FAF7F2]/60">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C42]">
              Signature Edits
            </p>
            <h2 className="mt-1 font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
              Featured Collections
            </h2>
          </div>

          <div className="grid gap-3.5 sm:gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {FEATURED_COLLECTIONS.map((col) => (
              <Link
                key={col.name}
                href={col.href}
                className="group overflow-hidden rounded-xl sm:rounded-2xl border border-[#EFE8DC] bg-white flex flex-col hover:border-[#C59B5F] hover:shadow-sm transition-all"
              >
                <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-[#FAF7F2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={col.image}
                    alt={col.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-luxury text-lg sm:text-xl font-semibold text-[#221F1B] group-hover:text-[#A67C42]">
                      {col.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#6A6258] line-clamp-2">{col.desc}</p>
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#A67C42]">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: BESPOKE CONSULTATIONS (LEFT) + LIVE METAL RATES SIDE PANEL (RIGHT) */}
      <section className="py-12 sm:py-16 bg-white border-t border-[#EFE8DC]">
        <div className="mx-auto max-w-7xl px-3 sm:px-4 space-y-12">
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            {/* Left Side: Bespoke & Private Appointment Showcase */}
            <div className="lg:col-span-7 grid overflow-hidden rounded-3xl border border-[#E6DAC8] bg-[#FAF7F2] sm:grid-cols-2 items-stretch shadow-sm">
              <div className="relative min-h-[220px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-temple-heritage.jpg"
                  alt="Bespoke Gold Craftsmanship"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-7 space-y-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                  {isMr ? "खास वैयक्तिक सेवा" : "Bespoke Atelier"}
                </p>
                <h2 className="font-luxury text-2xl sm:text-3xl font-semibold text-[#221F1B] leading-tight">
                  {isMr
                    ? "तुमच्या पसंतीचा दागिना घडवून घ्या"
                    : "Bespoke & Bridal Consultations"}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#6A6258]">
                  {isMr
                    ? "लग्नसराईचे वधू संच आणि कस्टम डिझाइन्ससाठी अहिल्यानगर शोरूममध्ये वैयक्तिक भेट बुक करा."
                    : "Collaborate with our master goldsmiths for custom bridal sets, tailored sizing, and heirloom redesigns."}
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                      "Hello Chintamani Jewellers, I would like to book a private showroom / bespoke jewellery consultation."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#221F1B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#9A6F26]"
                  >
                    {isMr ? "सल्लामसलत बुक करा" : "Book Consultation"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/store-locator"
                    className="inline-flex items-center rounded-full border border-[#C59B5F] bg-white px-4 py-2 text-xs font-semibold text-[#221F1B] hover:bg-[#F5EFE6]"
                  >
                    {isMr ? "शोरूम पहा" : "Showroom"}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side: Compact Daily Bullion & Metal Rate Side Board */}
            <div
              id="live-rates"
              className="lg:col-span-5 rounded-3xl border border-[#E6DAC8] bg-[#FAF7F2] p-5 sm:p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#E6DAC8] pb-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A6F26]">
                      {isMr ? "दैनंदिन सुवर्ण दर फलक" : "Daily Metal Board"}
                    </p>
                    <h2 className="font-luxury text-2xl font-semibold text-[#221F1B]">
                      {isMr ? "आजचे सोने व चांदी दर" : "Today's Metal Rates"}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRatesOpen(true)}
                    className="rounded-full border border-[#C59B5F] bg-white px-3 py-1 text-[11px] font-semibold text-[#9A6F26] hover:bg-[#C59B5F] hover:text-white transition"
                  >
                    {isMr ? "सविस्तर पहा" : "Side Panel"}
                  </button>
                </div>

                <div className="mt-3 divide-y divide-[#EFE8DC]">
                  {rates.map((rate) => {
                    const diff = rate.ratePerGram - rate.previousRatePerGram;
                    return (
                      <div
                        key={rate.id}
                        className="flex items-center justify-between py-2 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-[#221F1B]">
                            {rate.label}
                          </span>
                          <span className="ml-1.5 rounded bg-white px-1.5 py-0.5 text-[9px] text-[#6A6258] border border-[#EFE8DC]">
                            {rate.isDemo ? "Demo" : rate.source}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          {diff > 0 ? (
                            <span className="inline-flex items-center text-[11px] font-medium text-emerald-700">
                              <ArrowUpRight className="h-3 w-3" />+{formatINR(diff)}
                            </span>
                          ) : diff < 0 ? (
                            <span className="inline-flex items-center text-[11px] font-medium text-red-600">
                              <ArrowDownRight className="h-3 w-3" />
                              {formatINR(diff)}
                            </span>
                          ) : (
                            <span className="inline-flex items-center text-[11px] text-[#6A6258]">
                              <Minus className="h-2.5 w-2.5" />
                            </span>
                          )}
                          <span className="font-bold text-sm text-[#221F1B] w-20 text-right">
                            {formatINR(rate.ratePerGram)}/g
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#E6DAC8] text-[10px] text-[#6A6258] flex items-center justify-between">
                <span>Admin Manual / Demo Rates</span>
                <span>
                  {new Date(rates[0]?.updatedAt || Date.now()).toLocaleDateString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          {/* Fine-Line Assurance Bar (UK Luxury Gold House Pattern) */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-7">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "चिंतामणी विश्वास" : "The Chintamani Standard"}
              </p>
              <h2 className="mt-1 font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {isMr ? "आम्हालाच का निवडावे?" : "Crafted on Trust & Transparency"}
              </h2>
            </div>

            <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {settings.verifiedTrustBadges
                .filter((b) => b.verified)
                .map((badge, idx) => {
                  const Icons = [
                    Award,
                    Sparkles,
                    Gem,
                    ShieldCheck,
                    HeartHandshake,
                    Star,
                  ];
                  const Icon = Icons[idx % Icons.length];
                  return (
                    <div
                      key={badge.title}
                      className="rounded-2xl border border-[#E6DAC8] bg-[#FAF7F2]/70 p-5 sm:p-6 transition-colors hover:border-[#C59B5F]"
                    >
                      <div className="flex items-start gap-4">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#C59B5F]/50 text-[#9A6F26]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-luxury text-xl font-semibold text-[#221F1B]">
                            {badge.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#6A6258]">
                            {badge.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: ABOUT OUR HERITAGE */}
      <section className="py-12 sm:py-16 bg-[#F6F1E9] border-y border-[#E6DAC8]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 px-3 sm:px-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E6DAC8] shadow-sm aspect-[16/10] sm:aspect-[4/3]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-bridal.jpg"
              alt="Chintamani Jewellers Craftsmanship"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#9A6F26]">
              {isMr ? "आमचा वारसा आणि कारागिरी" : "Our Heritage & Craftsmanship"}
            </p>
            <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
              {isMr
                ? "सुंदर दागिन्यांद्वारे जपलेल्या अविस्मरणीय आठवणी"
                : settings.aboutHeadline}
            </h2>
            <p className="text-xs sm:text-base leading-relaxed text-[#5C5349]">
              {settings.aboutStory}
            </p>
            <div className="border-l-2 border-[#C59B5F] pl-4 py-1 text-xs sm:text-sm italic text-[#221F1B]">
              &ldquo;Every ornament carries a transparent weight statement, honest making-charge clarity, and multi-generational care.&rdquo;
            </div>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#221F1B] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#9A6F26]"
              >
                {isMr ? "अधिक वाचा" : "Discover Our Story"}{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: PATRON STORIES / TESTIMONIALS */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-4">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
              {isMr ? "ग्राहकांचा अनुभव" : "Client Reflections"}
            </p>
            <h2 className="mt-1 font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
              {isMr ? "ग्राहकांचे अभिप्राय" : "Trusted By Families"}
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3">
            {testimonials.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-[#E6DAC8] bg-[#FAF7F2]/60 p-5 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C59B5F]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  {rev.title && (
                    <h3 className="mt-3 font-luxury text-xl font-semibold text-[#221F1B]">
                      {rev.title}
                    </h3>
                  )}
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C5349]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-5 border-t border-[#E6DAC8] pt-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#221F1B]">
                    {rev.customerName}
                  </span>
                  {rev.city && (
                    <span className="text-[#6A6258]">{rev.city}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: SHOWROOM & PRIVATE VIEWING */}
      {store && (
        <section className="py-12 sm:py-16 bg-[#FAF7F2] border-t border-[#EFE8DC]">
          <div className="mx-auto grid max-w-7xl gap-6 sm:gap-10 px-3 sm:px-4 md:grid-cols-2 items-center">
            <div className="space-y-4">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
                {isMr ? "शोरूमला भेट द्या" : "Flagship Showroom"}
              </p>
              <h2 className="font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
                {store.name}
              </h2>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#5C5349]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#9A6F26] mt-0.5" />
                  <span>
                    {store.addressLine}, {store.city}, {store.state} –{" "}
                    {store.pinCode}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#9A6F26]" />
                  <span>{store.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#9A6F26]" />
                  <span>{store.email}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#9A6F26]" />
                  <span>{store.openingHours}</span>
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={store.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#221F1B] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#9A6F26]"
                >
                  {isMr ? "दिशा पहा" : "Get Directions"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/store-locator"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#221F1B] hover:bg-[#F5EFE6]"
                >
                  {isMr ? "संपूर्ण माहिती" : "Showroom Details"}
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E6DAC8] bg-white shadow-sm h-64 sm:h-80">
              <iframe
                title={store.name}
                src={store.mapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      )}

      {/* SECTION 12: NEWSLETTER / INNER CIRCLE */}
      <section className="py-10 sm:py-14 bg-white border-t border-[#EFE8DC]">
        <div className="mx-auto max-w-3xl px-3 sm:px-4 text-center">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#9A6F26]">
            {isMr ? "खास आमंत्रणे व नवीन कलेक्शन" : "Join The Chintamani Inner Circle"}
          </p>
          <h2 className="mt-1 font-luxury text-2xl sm:text-3xl md:text-4xl font-semibold text-[#221F1B]">
            {isMr
              ? "आमच्या नवीनतम कलेक्शनबद्दल अपडेट रहा"
              : "Stay Updated With Our Latest Collections"}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6A6258]">
            {isMr
              ? "नवीन डिझाइन्स, सणासुदीच्या ऑफर्स आणि दैनंदिन सोन्याचे दर थेट ईमेलवर मिळवा."
              : "Receive early previews of seasonal bridal launches, auspicious offers, and daily rate alerts."}
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-5 flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder={isMr ? "तुमचा ईमेल पत्ता लिहा" : "Enter email address"}
              className="flex-1 rounded-full border border-[#E2D6C3] bg-[#FAF7F2] px-4 py-2.5 text-xs sm:text-sm text-[#221F1B] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#221F1B] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#9A6F26]"
            >
              {isMr ? "सदस्य व्हा" : "Subscribe"}
            </button>
          </form>
          {newsletterStatus && (
            <p className="mt-2 text-xs font-medium text-emerald-700">
              {newsletterStatus}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
