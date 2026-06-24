"use client";

import { motion } from "framer-motion";

const logos = [
  "TechCrunch",
  "Product Hunt",
  "Forbes",
  "Wired",
  "The Verge",
  "Fast Company",
  "Mashable",
  "VentureBeat",
];

export default function TrustStrip() {
  return (
    <section className="py-14 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-sm font-medium text-white/30 uppercase tracking-widest">
          As featured in
        </p>
      </div>
      <div className="relative flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 items-center whitespace-nowrap min-w-max"
        >
          {[...logos, ...logos].map((name, i) => (
            <span
              key={i}
              className="text-2xl font-black text-white/15 hover:text-white/30 transition-colors cursor-default select-none tracking-tight"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
