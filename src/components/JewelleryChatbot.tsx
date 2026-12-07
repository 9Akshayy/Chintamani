"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Bot,
  Send,
  Sparkles,
  User as UserIcon,
  X,
} from "lucide-react";
import { formatINR } from "@/lib/pricing";
import { useStore } from "./StoreProvider";
import type {
  DemoMetalRate,
  DemoStoreLocation,
  SiteSettingsConfig,
} from "@/lib/demo-data";
import type { EnrichedProduct } from "@/lib/store";

interface JewelleryChatbotProps {
  settings: SiteSettingsConfig;
  rates: DemoMetalRate[];
  store: DemoStoreLocation | null;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  links?: { label: string; href: string }[];
  products?: EnrichedProduct[];
}

export function JewelleryChatbot({
  settings,
  rates,
  store,
}: JewelleryChatbotProps) {
  const { lang } = useStore();
  const isMr = lang === "mr";
  const pathname = usePathname();
  const isProductPage = pathname.startsWith("/product/");

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: isMr
        ? `नमस्कार! मी ${settings.businessName} चा ज्वेलरी सहाय्यक आहे. आजचे सोने/चांदी दर, डिजिटल गोल्ड, अंगठ्या किंवा दागिन्यांबद्दल विचारा.`
        : `Namaste! Welcome to ${settings.businessName}. Ask me about today's Gold/Silver/Diamond rates, 24KT Digital Gold, Swiss couple rings, or bridal jewellery.`,
      links: [
        { label: isMr ? "डिजिटल गोल्ड खरेदी" : "Buy Digital Gold", href: "/digital-gold" },
        { label: isMr ? "सर्व दागिने" : "Browse Catalog", href: "/jewellery" },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking, open]);

  const quickPrompts = isMr
    ? [
        "आजचे सोने व चांदी दर",
        "२४ कॅरेट डिजिटल गोल्ड",
        "स्विस कपल रिंग्ज व हिऱ्यांच्या अंगठ्या",
        "शोरूम पत्ता व वेळ",
      ]
    : [
        "Today's Gold & Silver Rates",
        "Buy 24KT Digital Gold",
        "Men's Diamond & Couple Rings",
        "Showroom Address & Timings",
      ];

  async function processQuery(rawText: string) {
    const text = rawText.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    const lower = text.toLowerCase();

    try {
      // 1. Live Rates Query
      if (
        lower.includes("rate") ||
        lower.includes("price") ||
        lower.includes("gold rate") ||
        lower.includes("silver rate") ||
        lower.includes("दर") ||
        lower.includes("भाव")
      ) {
        const g24 = rates.find((r) => r.metalKey === "GOLD_24KT");
        const g22 = rates.find((r) => r.metalKey === "GOLD_22KT");
        const g18 = rates.find((r) => r.metalKey === "GOLD_18KT");
        const sil = rates.find((r) => r.metalKey === "SILVER_999");
        const plt = rates.find((r) => r.metalKey === "PLATINUM_950");

        const replyLines = [
          isMr ? "आजचे थेट धातू दर:" : "Today's Live Metal Rates:",
          g24 ? `• 24KT Gold: ${formatINR(g24.ratePerGram)}/g (${formatINR(g24.ratePerGram * 10)}/10g)` : "",
          g22 ? `• 22KT Gold: ${formatINR(g22.ratePerGram)}/g (${formatINR(g22.ratePerGram * 10)}/10g)` : "",
          g18 ? `• 18KT Diamond Base: ${formatINR(g18.ratePerGram)}/g` : "",
          sil ? `• 999 Silver: ${formatINR(sil.ratePerGram)}/g (${formatINR(sil.ratePerGram * 10)}/10g)` : "",
          plt ? `• 950 Platinum: ${formatINR(plt.ratePerGram)}/g` : "",
        ].filter(Boolean);

        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: "bot",
            text: replyLines.join("\n"),
            links: [
              { label: isMr ? "डिजिटल गोल्ड घ्या" : "Buy 24KT Digital Gold", href: "/digital-gold" },
            ],
          },
        ]);
        return;
      }

      // 2. Digital Gold Query
      if (
        lower.includes("digital") ||
        lower.includes("101") ||
        lower.includes("vault") ||
        lower.includes("डिजिटल")
      ) {
        const g24 = rates.find((r) => r.metalKey === "GOLD_24KT");
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: "bot",
            text: isMr
              ? `तुम्ही फक्त ₹१०१ पासून २४ कॅरेट ९९९.९ शुद्ध डिजिटल सोने खरेदी करू शकता (आजचा दर: ${g24 ? formatINR(g24.ratePerGram) : "—"}/ग्रॅम). हवे तेव्हा नाणी किंवा दागिन्यांत रूपांतर करता येते.`
              : `You can buy 24KT 999.9 pure Digital Gold starting at just ₹101 (Live rate: ${g24 ? formatINR(g24.ratePerGram) : "—"}/g). Accumulate grams in your Digital Gold Vault and redeem anytime for coins or jewellery.`,
            links: [
              { label: isMr ? "डिजिटल गोल्ड पेज उघडा" : "Open Digital Gold Calculator", href: "/digital-gold" },
            ],
          },
        ]);
        return;
      }

      // 3. Showroom / Contact / Location Query
      if (
        lower.includes("address") ||
        lower.includes("showroom") ||
        lower.includes("location") ||
        lower.includes("timing") ||
        lower.includes("time") ||
        lower.includes("contact") ||
        lower.includes("phone") ||
        lower.includes("पत्ता") ||
        lower.includes("वेळ") ||
        lower.includes("शोरूम")
      ) {
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: "bot",
            text: store
              ? `${store.name}\n${store.addressLine}, ${store.city} – ${store.pinCode}\nPhone: ${store.phone}\nHours: ${store.openingHours}`
              : `${settings.businessName}\n${settings.address}\nPhone: ${settings.phone}`,
            links: [
              { label: isMr ? "शोरूम व नकाशा पहा" : "Store Locator & Map", href: "/store-locator" },
              { label: isMr ? "संपर्क साधा" : "Contact Us", href: "/contact" },
            ],
          },
        ]);
        return;
      }

      // 4. Making Charges / GST / Purity Query
      if (
        lower.includes("making") ||
        lower.includes("gst") ||
        lower.includes("hallmark") ||
        lower.includes("purity") ||
        lower.includes("घडणावळ") ||
        lower.includes("शुद्धता")
      ) {
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: "bot",
            text: isMr
              ? "आमचे सर्व २२ कॅरेट आणि १८ कॅरेट दागिने BIS हॉलमार्क प्रमाणित आहेत. प्रत्येक दागिन्यावर निव्वळ वजन, घडणावळ आणि ३% जीएसटी पूर्णपणे पारदर्शकपणे दाखवला जातो."
              : "All our 22KT gold and 18KT diamond jewellery is BIS Hallmarked. Every product page displays exact net weight, making charges, stone charges, and 3% GST transparently.",
            links: [
              { label: isMr ? "सर्व दागिने पहा" : "Explore Hallmarked Jewellery", href: "/jewellery" },
            ],
          },
        ]);
        return;
      }

      // 5. Product Search Query (Swiss, Couple, Men's Diamond, Ring, Necklace, Chain, Bangle, etc.)
      const searchKeywords = [
        "swiss",
        "couple",
        "men",
        "diamond",
        "ring",
        "necklace",
        "haar",
        "chain",
        "bangle",
        "bracelet",
        "earring",
        "mangalsutra",
        "silver",
        "platinum",
        "coin",
        "bridal",
        "अंगठी",
        "कपल",
        "हिरे",
      ];
      const matchedKeyword = searchKeywords.find((k) => lower.includes(k));
      const searchTerm =
        matchedKeyword === "अंगठी"
          ? "ring"
          : matchedKeyword === "कपल"
            ? "couple"
            : matchedKeyword === "हिरे"
              ? "diamond"
              : matchedKeyword || text.split(" ")[0];

      const res = await fetch(
        `/api/products?q=${encodeURIComponent(searchTerm)}&limit=3`
      );
      if (res.ok) {
        const data = await res.json();
        const found: EnrichedProduct[] = data.products || [];
        if (found.length > 0) {
          setMessages((prev) => [
            ...prev,
            {
              id: `b-${Date.now()}`,
              sender: "bot",
              text: isMr
                ? `"${text}" साठी काही निवडक दागिने:`
                : `Here are curated matches for "${text}":`,
              products: found,
              links: [
                {
                  label: isMr ? "सर्व परिणाम पहा" : "View All Matching Pieces",
                  href: `/jewellery?q=${encodeURIComponent(searchTerm)}`,
                },
              ],
            },
          ]);
          return;
        }
      }

      // Fallback friendly response + WhatsApp handoff
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text: isMr
            ? `मी तुम्हाला नक्की मदत करू शकतो! तुम्ही आमचे सर्व दागिने पाहू शकता किंवा थेट व्हॉट्सॲपवर (${settings.phone}) आमच्या तज्ज्ञांशी बोलू शकता.`
            : `I'd love to help with that! You can browse our category-wise catalogue or connect directly with our jewellery advisor on WhatsApp (${settings.phone}).`,
          links: [
            { label: isMr ? "सर्व दागिने पहा" : "Browse All Jewellery", href: "/jewellery" },
            { label: isMr ? "डिजिटल गोल्ड" : "Buy Digital Gold", href: "/digital-gold" },
          ],
        },
      ]);
    } finally {
      setThinking(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    processQuery(input);
  }

  return (
    <div
      className={`fixed left-3 sm:left-6 z-40 ${
        isProductPage
          ? "bottom-[calc(8.25rem+env(safe-area-inset-bottom,0px))] lg:bottom-6"
          : "bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:bottom-6"
      }`}
    >
      {open && (
        <div className="mb-3 flex h-[470px] max-h-[74vh] w-[340px] sm:w-[380px] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-[#E6DAC8] bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#7A5110] via-[#9A6F26] to-[#6B4309] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Sparkles className="h-4 w-4 text-[#F5DCA8]" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold leading-tight">
                  {settings.businessName}
                </div>
                <div className="text-[10px] text-white/80 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {isMr ? "ज्वेलरी सहाय्यक • ऑनलाइन" : "Jewellery Concierge • Online"}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 hover:bg-white/15"
              aria-label="Close chatbot"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-[#FAF7F2]/60 p-3.5 text-xs"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#9A6F26] text-white mt-0.5">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] space-y-2 rounded-2xl px-3.5 py-2.5 shadow-xs ${
                    msg.sender === "user"
                      ? "bg-[#221F1B] text-white rounded-br-xs"
                      : "bg-white border border-[#EFE8DC] text-[#221F1B] rounded-bl-xs"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                  {msg.products && msg.products.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {msg.products.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/product/${prod.slug}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl border border-[#EFE8DC] bg-[#FAF7F2] p-2 hover:border-[#C59B5F] transition"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={prod.images[0]?.url || "/images/cat-gold-rings.jpg"}
                            alt={prod.name}
                            className="h-10 w-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-semibold text-[#221F1B]">
                              {prod.name}
                            </div>
                            <div className="text-[11px] font-bold text-[#9A6F26]">
                              {formatINR(prod.price.finalPrice)}
                            </div>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9A6F26]" />
                        </Link>
                      ))}
                    </div>
                  )}

                  {msg.links && msg.links.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.links.map((lk) => (
                        <Link
                          key={lk.href}
                          href={lk.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#C59B5F] bg-[#FAF7F2] px-2.5 py-1 text-[10.5px] font-semibold text-[#9A6F26] hover:bg-[#9A6F26] hover:text-white transition"
                        >
                          {lk.label}
                          <ArrowRight className="h-2.5 w-2.5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === "user" && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[#221F1B] mt-0.5">
                    <UserIcon className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}

            {thinking && (
              <div className="flex items-center gap-2 text-[11px] text-[#6A6258]">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#9A6F26] text-white">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <span>{isMr ? "उत्तर शोधत आहे..." : "Checking atelier..."}</span>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#EFE8DC] bg-white px-3 py-2 no-scrollbar">
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => processQuery(qp)}
                className="shrink-0 rounded-full border border-[#E6DAC8] bg-[#FAF7F2] px-2.5 py-1 text-[10.5px] font-medium text-[#221F1B] hover:border-[#C59B5F] hover:text-[#9A6F26] transition"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#EFE8DC] bg-white px-3 py-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isMr ? "सोने दर, अंगठ्या किंवा प्रश्न विचारा..." : "Ask about rates, rings, digital gold..."
              }
              className="flex-1 rounded-full border border-[#E6DAC8] bg-[#FAF7F2] px-3.5 py-2 text-xs text-[#221F1B] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#221F1B] text-white hover:bg-[#9A6F26] disabled:opacity-40 transition"
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Concierge Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full border border-[#C59B5F]/60 bg-[#221F1B] px-3.5 py-2.5 text-white shadow-lg transition hover:bg-[#9A6F26] active:scale-95"
        aria-label="Open Jewellery Concierge Chatbot"
      >
        <Sparkles className="h-4 w-4 text-[#F5DCA8]" />
        <span className="text-xs font-semibold">
          {isMr ? "सहाय्यक" : "Ask Concierge"}
        </span>
      </button>
    </div>
  );
}
