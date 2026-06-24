"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Wand2, Film, Mic } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-purple-700/30 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-pink-600/25 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-orange-500/15 blur-[120px]"
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — copy */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-purple-500/30 text-sm font-medium text-purple-300 mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Now powered by GPT-4o Vision
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] tracking-tight mb-6"
          >
            Create{" "}
            <span className="gradient-text">stunning</span>
            <br />
            videos with AI
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-white/60 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            Turn a script, idea, or rough footage into a polished, share-ready
            video in minutes — no editing skills required.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <motion.a
              href="#pricing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl btn-primary text-white font-semibold text-base shadow-2xl shadow-purple-500/30"
            >
              Start for free
              <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#gallery"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl glass-card border border-white/10 text-white font-semibold text-base hover:border-white/20 transition-colors"
            >
              <Play className="w-5 h-5 fill-white" />
              Watch demo
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-6 justify-center lg:justify-start"
          >
            <div className="flex -space-x-2">
              {["bg-purple-400", "bg-pink-400", "bg-orange-400", "bg-cyan-400", "bg-lime-400"].map(
                (c, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${c} border-2 border-[#0a0a0f] flex items-center justify-center text-xs font-bold text-white`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                )
              )}
            </div>
            <p className="text-sm text-white/50">
              <span className="text-white font-semibold">50,000+</span> creators already on board
            </p>
          </motion.div>
        </motion.div>

        {/* Right — animated editor mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Main editor window */}
          <div className="relative rounded-3xl glow-border glass-card overflow-hidden shadow-2xl shadow-purple-900/50">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-white/5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-white/30 text-xs ml-2">FrameAI Editor</span>
            </div>

            {/* Preview area */}
            <div className="relative aspect-video bg-gradient-to-br from-purple-900/60 via-pink-900/40 to-orange-900/30 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-16 h-16 rounded-full bg-white/10 backdrop-blur flex items-center justify-center cursor-pointer"
                >
                  <Play className="w-7 h-7 text-white fill-white ml-1" />
                </motion.div>
              </div>
              {/* Decorative scene */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <div className="h-1 rounded-full bg-white/20 w-32 mb-1" />
                  <div className="h-1 rounded-full bg-white/10 w-20" />
                </div>
                <div className="flex gap-2">
                  <div className="px-2 py-1 rounded-lg bg-white/10 text-white/60 text-xs">0:42</div>
                  <div className="px-2 py-1 rounded-lg bg-white/10 text-white/60 text-xs">4K</div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="px-5 py-4 border-b border-white/10">
              <div className="flex gap-1">
                {[40, 70, 30, 90, 55, 45, 80, 60, 35, 75, 50, 65].map((w, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    className="h-8 rounded flex-1 origin-bottom"
                    style={{
                      background: `linear-gradient(to top, ${
                        i < 5 ? "#7c3aed" : i < 9 ? "#ec4899" : "#f97316"
                      }80, transparent)`,
                      opacity: 0.5 + (w / 100) * 0.5,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* AI tools row */}
            <div className="px-5 py-3 flex items-center gap-3">
              {[
                { icon: Wand2, label: "Auto-Edit", color: "text-purple-400" },
                { icon: Mic, label: "Voiceover", color: "text-pink-400" },
                { icon: Film, label: "Templates", color: "text-orange-400" },
              ].map(({ icon: Icon, label, color }) => (
                <motion.button
                  key={label}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-card border border-white/10 text-xs font-medium hover:border-white/20 transition-colors"
                >
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                  <span className="text-white/70">{label}</span>
                </motion.button>
              ))}
              <div className="ml-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-xl btn-primary text-white text-xs font-semibold shadow-lg shadow-purple-500/30"
                >
                  Export
                </motion.button>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-5 -right-5 px-4 py-2 rounded-2xl glass-card border border-green-500/30 text-xs font-semibold text-green-400 shadow-lg shadow-green-500/10"
          >
            ✨ AI Scene Generated
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-4 -left-4 px-4 py-2 rounded-2xl glass-card border border-pink-500/30 text-xs font-semibold text-pink-400 shadow-lg shadow-pink-500/10"
          >
            🎵 Voiceover Ready
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
