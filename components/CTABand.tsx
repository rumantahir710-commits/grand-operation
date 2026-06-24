"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function CTABand() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="relative rounded-[2.5rem] overflow-hidden p-12 md:p-20 text-center"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-pink-700 to-orange-600" />
          {/* Animated blobs inside */}
          <motion.div
            animate={{ scale: [1, 1.3, 1], rotate: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], rotate: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

          <div className="relative z-10">
            <motion.div variants={fadeUp}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur border border-white/20 text-sm font-medium text-white mb-8">
                <Sparkles className="w-4 h-4" />
                Free forever plan available
              </div>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight"
            >
              Your next viral video
              <br />
              starts right here.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-white/75 text-lg md:text-xl max-w-2xl mx-auto mb-10"
            >
              Join 50,000+ creators already using FrameAI to publish faster,
              look more professional, and grow their audience — without burning
              out.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-gray-900 font-bold text-base shadow-2xl hover:shadow-white/30 transition-shadow"
              >
                Start creating for free
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur border border-white/20 text-white font-semibold text-base hover:bg-white/15 transition-colors"
              >
                Talk to sales
              </motion.a>
            </motion.div>

            <motion.p variants={fadeUp} className="mt-6 text-white/45 text-sm">
              No credit card required · 14-day Pro trial included
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
