import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Digital Gift Cards — Dustin Do",
  description:
    "Interactive, hand-crafted digital gift experiences: unwrap, explore and discover a personal message.",
};

interface Gift {
  href: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
}

const gifts: Gift[] = [
  {
    href: "/anna",
    title: "Fireside Gift Box",
    tagline: "Warm · Cozy · Romantic",
    description:
      "Untie the ribbon, tear the wrapping, lift the lid and break a wax seal to reveal a heartfelt letter and photos by candlelight.",
    image: "/gifts/anna.jpg",
    accent: "from-rose-500/80 to-amber-500/80",
  },
  {
    href: "/snowman",
    title: "Snowman's Secret",
    tagline: "Playful · Bright · Magical",
    description:
      "Undress a cheerful snowman, take him apart snowball by snowball, then brush away the snow to uncover a hidden Christmas card.",
    image: "/gifts/snowman.jpg",
    accent: "from-sky-400/80 to-indigo-500/80",
  },
];

export default function GiftsPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="font-display font-bold text-xl text-cyan-400 hover:text-cyan-300 transition-colors">
          DD.
        </Link>
        <Link href="/" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors">
          ← Back to portfolio
        </Link>
      </header>

      <section className="max-w-6xl mx-auto px-6 pt-8 pb-20">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-3">
          Digital Gift Cards
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
          Gifts you unwrap on screen
        </h1>
        <p className="text-gray-400 max-w-2xl mb-12 leading-relaxed">
          Each one is a little interactive experience — drag, pull and explore your
          way to a personal message hidden inside. Open one below, or get your own
          made with your names, message and photos.
        </p>

        <div className="grid gap-8 sm:grid-cols-2">
          {gifts.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group relative rounded-2xl overflow-hidden border border-gray-800/70 bg-[#0d1526] hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/20"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.image}
                  alt={g.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${g.accent} opacity-0 group-hover:opacity-20 transition-opacity`} />
              </div>
              <div className="p-6">
                <p className="text-xs font-medium tracking-widest uppercase text-cyan-400/80 mb-2">
                  {g.tagline}
                </p>
                <h2 className="font-display text-2xl font-bold mb-2 group-hover:text-cyan-300 transition-colors">
                  {g.title}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {g.description}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400">
                  Open the gift
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
