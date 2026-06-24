"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Upload, Wand2, Share2 } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload or Describe",
    description:
      "Start with a script, a prompt, raw footage, or even just a URL. FrameAI understands your intent from day one.",
    gradient: "from-purple-500 to-pink-500",
    connector: true,
  },
  {
    step: "02",
    icon: Wand2,
    title: "Edit with AI",
    description:
      "Our AI edits, trims, adds voiceover, captions, and music. You stay in control with our intuitive visual editor.",
    gradient: "from-pink-500 to-orange-500",
    connector: true,
  },
  {
    step: "03",
    icon: Share2,
    title: "Export & Share",
    description:
      "Download in any resolution or publish directly to your social channels with one click.",
    gradient: "from-orange-500 to-cyan-500",
    connector: false,
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-24 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-700/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-pink-400 uppercase tracking-widest mb-4">
            Simple as 1-2-3
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            From idea to viral video{" "}
            <span className="gradient-text">in minutes</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No timeline juggling, no plugin nightmares. Just AI doing the work
            while you take the credit.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 relative"
        >
          {steps.map(({ step, icon: Icon, title, description, gradient, connector }) => (
            <motion.div key={step} variants={fadeUp} className="relative">
              <div className="glass-card border border-white/8 rounded-3xl p-8 h-full hover:border-white/15 transition-colors">
                {/* Step number */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-4xl font-black text-white/10">{step}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-white/55 leading-relaxed">{description}</p>
              </div>

              {/* Arrow connector (desktop) */}
              {connector && (
                <div className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 z-10 items-center">
                  <div className="w-8 h-px bg-gradient-to-r from-white/20 to-white/5" />
                  <div className="w-2 h-2 rounded-full bg-white/20" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
