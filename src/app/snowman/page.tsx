"use client";

import dynamic from "next/dynamic";

// The experience uses canvas, pointer-drag physics and random timing, so it
// is rendered in the browser only.
const SnowmanGift = dynamic(() => import("./SnowmanGift"), { ssr: false });

export default function SnowmanPage() {
  return <SnowmanGift />;
}
