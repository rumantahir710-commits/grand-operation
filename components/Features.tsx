"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  FileText,
  Scissors,
  Mic2,
  LayoutTemplate,
  Eraser,
  Download,
} from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

const features = [
  {
    icon: FileText,
    title: "Script to Video",
    description:
      "Paste any script and watch AI transform it into a full video with scenes, B-roll, and captions — in seconds.",
    gradient: "from-purple-500 to-indigo-500",
    glow: "shadow-purple-500/20",
  },
  {
    icon: Scissors,
    title: "Auto-Editing AI",
    description:
      "Our AI cuts the fluff, syncs clips to audio beats, and applies smooth transitions automatically.",
    gradient: "from-pink-500 to-rose-500",
    glow: "shadow-pink-500/20",
  },
  {
    icon: Mic2,
    title: "AI Voiceover",
    description:
      "Choose from 120+ ultra-realistic AI voices across 40 languages. Clone your own voice in under 2 minutes.",
    gradient: "from-orange-500 to-amber-500",
    glow: "shadow-orange-500/20",
  },
  {
    icon: LayoutTemplate,
    title: "1000+ Templates",
    description:
      "Jump-start any project with professionally designed templates for YouTube, TikTok, ads, and more.",
    gradient: "from-cyan-500 to-blue-500",
    glow: "shadow-cyan-500/20",
  },
  {
    icon: Eraser,
    title: "Background Removal",
    description:
      "Remove or replace any background in real-time with pixel-perfect AI masking — no green screen needed.",
    gradient: "from-lime-500 to-green-500",
    glow: "shadow-lime-500/20",
  },
  {
    icon: Download,
    title: "One-Click Export",
    description:
      "Export in 4K, 1080p, or any custom format. Direct publish to YouTube, TikTok, Instagram, and LinkedIn.",
    gradient: "from-violet-500 to-purple-500",
    glow: "shadow-violet-500/20",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
  gradient,
  glow,
  index,
}: (typeof features)[0] & { index: number }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative p-6 rounded-3xl glass-card border border-white/8 hover:border-white/15 transition-colors shadow-xl ${glow} group cursor-default`}
    >
      <div
        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 shadow-lg ${glow}`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-white/55 text-sm leading-relaxed">{description}</p>

      {/* Hover glow corner */}
      <div
        className={`absolute top-0 right-0 w-24 h-24 rounded-3xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-300`}
      />
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          ref={ref}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-purple-400 uppercase tracking-widest mb-4">
            Everything you need
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Powerful features,{" "}
            <span className="gradient-text">zero learning curve</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            From first draft to final export, FrameAI handles the heavy lifting
            so you can focus on your story.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
