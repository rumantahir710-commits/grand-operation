"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Zap } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

const plans = [
  {
    name: "Free",
    price: "0",
    description: "Perfect for trying things out",
    highlight: false,
    cta: "Start free",
    features: [
      "5 videos per month",
      "720p export",
      "10 AI voiceover minutes",
      "50 templates",
      "FrameAI watermark",
      "Community support",
    ],
    gradient: "from-white/5 to-white/0",
    border: "border-white/10",
  },
  {
    name: "Pro",
    price: "29",
    description: "For creators who mean business",
    highlight: true,
    cta: "Start Pro trial",
    features: [
      "Unlimited videos",
      "4K export",
      "Unlimited AI voiceover",
      "1,000+ templates",
      "No watermark",
      "Background removal",
      "Priority support",
      "Custom branding",
    ],
    gradient: "from-purple-600/30 to-pink-600/20",
    border: "border-purple-500/50",
  },
  {
    name: "Studio",
    price: "89",
    description: "For teams and agencies",
    highlight: false,
    cta: "Contact sales",
    features: [
      "Everything in Pro",
      "10 team seats",
      "Custom AI voice clone",
      "API access",
      "White-label exports",
      "Advanced analytics",
      "SLA & dedicated support",
    ],
    gradient: "from-white/5 to-white/0",
    border: "border-white/10",
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-1/4 top-1/3 w-[400px] h-[400px] bg-pink-700/10 blur-[120px] rounded-full" />
        <div className="absolute left-1/4 bottom-1/4 w-[300px] h-[300px] bg-purple-700/15 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-orange-400 uppercase tracking-widest mb-4">
            Pricing
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Plans that{" "}
            <span className="gradient-text">scale with you</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No hidden fees. Cancel anytime. All plans include a 14-day money-back
            guarantee.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6 items-start"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              whileHover={plan.highlight ? { scale: 1.03 } : { scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative rounded-3xl border ${plan.border} bg-gradient-to-br ${plan.gradient} p-8 ${
                plan.highlight ? "shadow-2xl shadow-purple-500/25 animate-pulse-glow" : ""
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold shadow-lg shadow-purple-500/40">
                    <Zap className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold text-white/50 mb-1">{plan.name}</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-white/30 text-xl font-medium self-start mt-2">$</span>
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span className="text-white/40 text-sm mb-2">/month</span>
                </div>
                <p className="text-white/50 text-sm">{plan.description}</p>
              </div>

              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`block text-center py-3 rounded-2xl text-sm font-semibold mb-8 transition-all ${
                  plan.highlight
                    ? "btn-primary text-white shadow-lg shadow-purple-500/30"
                    : "glass-card border border-white/10 text-white hover:border-white/20"
                }`}
              >
                {plan.cta}
              </motion.a>

              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/70">
                    <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
