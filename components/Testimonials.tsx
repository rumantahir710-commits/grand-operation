"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { fadeUp } from "@/lib/motion";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Creator · 1.2M subscribers",
    avatar: "SC",
    avatarBg: "from-purple-500 to-pink-500",
    quote:
      "FrameAI cut my video production time by 80%. I used to spend an entire day editing — now I'm done in under an hour and the quality is honestly better.",
    stars: 5,
  },
  {
    name: "Marcus Williams",
    role: "Head of Marketing · Stripe",
    avatar: "MW",
    avatarBg: "from-cyan-500 to-blue-500",
    quote:
      "We replaced our entire video production stack with FrameAI. The AI voiceover is indistinguishable from human narration, and the template library is unreal.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "EdTech Founder",
    avatar: "PN",
    avatarBg: "from-orange-500 to-pink-500",
    quote:
      "I publish 20 course videos per week. FrameAI is the only tool that keeps up. The script-to-video feature alone saves me 15 hours every week.",
    stars: 5,
  },
  {
    name: "Dmitri Volkov",
    role: "Agency Owner · MediaForge",
    avatar: "DV",
    avatarBg: "from-lime-500 to-cyan-500",
    quote:
      "Our client turnaround time dropped from 2 weeks to 2 days. FrameAI is the closest thing to having an extra video editor on the team — one that never sleeps.",
    stars: 5,
  },
  {
    name: "Aaliyah Johnson",
    role: "Fitness Coach · 500K followers",
    avatar: "AJ",
    avatarBg: "from-rose-500 to-orange-500",
    quote:
      "The background removal is witchcraft. No green screen, no fuss — just perfect cutouts every time. My production value went through the roof overnight.",
    stars: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] bg-purple-700/8 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-purple-400 uppercase tracking-widest mb-4">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Loved by{" "}
            <span className="gradient-text">50,000+ creators</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Don&apos;t take our word for it — here&apos;s what creators and brands are saying.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
        >
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {visible.map((t, i) => (
              <motion.div
                key={`${t.name}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card border border-white/8 rounded-3xl p-6 flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/75 text-sm leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass-card border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-white/60" />
            </button>
            <div className="flex gap-1.5 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === current ? "w-6 bg-purple-500" : "w-1.5 bg-white/20"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass-card border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-white/60" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
