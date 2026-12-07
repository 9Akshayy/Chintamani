import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const COLLECTIONS = [
  {
    name: "Jali & Filigree Gold",
    desc: "22KT openwork chandbalis, jhumkas, and heritage temple designs.",
    image: "/images/uk-gold-earrings.jpg",
    href: "/jewellery?collection=Traditional",
  },
  {
    name: "Diamond Solitaires",
    desc: "Solitaire rings, diamond pendants, and modern 18KT fine jewellery.",
    image: "/images/uk-diamond-pendant.jpg",
    href: "/jewellery?collection=Diamond",
  },
  {
    name: "Bridal Collection",
    desc: "Complete bridal sets crafted for weddings and auspicious ceremonies.",
    image: "/images/hero-royal-bride.jpg",
    href: "/jewellery?collection=Bridal",
  },
  {
    name: "Italian & Spiga Chains",
    desc: "22KT herringbone, rope, and box chains crafted for everyday poise.",
    image: "/images/uk-gold-chain.jpg",
    href: "/jewellery?category=gold-chains",
  },
  {
    name: "Modern Wristwear",
    desc: "22KT hinged oval cuffs, kangan bangles, and diamond tennis bracelets.",
    image: "/images/uk-gold-bracelet.jpg",
    href: "/jewellery?category=bracelets",
  },
  {
    name: "950 Platinum & Bullion",
    desc: "950 Platinum eternity bands and 24KT 999 purity investment coins.",
    image: "/images/uk-platinum-band.jpg",
    href: "/jewellery/platinum",
  },
];

export default function CollectionsPage() {
  return (
    <div className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A67C42]">
            Curated Signatures
          </p>
          <h1 className="font-luxury text-4xl sm:text-5xl font-semibold text-[#221F1B]">
            Our Collections
          </h1>
          <p className="mt-2 text-sm text-[#6A6258]">
            Discover thoughtfully curated edits across bridal, traditional,
            diamond, and everyday fine jewellery.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group overflow-hidden rounded-3xl border border-[#EFE8DC] bg-[#FAF7F2]/50 hover:border-[#C59B5F] hover:shadow-lg transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="font-luxury text-2xl font-semibold text-[#221F1B] group-hover:text-[#A67C42]">
                  {c.name}
                </h2>
                <p className="mt-2 text-sm text-[#6A6258]">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A67C42]">
                  Explore Collection <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
