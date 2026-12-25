"use client";

import dynamic from "next/dynamic";

// The gift uses canvas, drag gestures and random twinkle timing, so it is
// rendered in the browser only.
const AnnaGift = dynamic(() => import("./AnnaGift"), { ssr: false });

export default function AnnaPage() {
  return <AnnaGift />;
}
