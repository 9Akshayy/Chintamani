import React from "react";
import { DigitalGoldClient } from "@/components/DigitalGoldClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Buy 24KT Digital Gold | Chintamani Jewellers",
  description:
    "Buy 24KT 999.9 pure Digital Gold online starting at ₹101 with transparent live rates and instant vault custody.",
};

export default function DigitalGoldPage() {
  const db = readStore();
  const gold24k = db.metalRates.find((r) => r.metalKey === "GOLD_24KT");

  return <DigitalGoldClient settings={db.settings} gold24kRate={gold24k} />;
}
