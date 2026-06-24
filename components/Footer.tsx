"use client";

import { motion } from "framer-motion";
import { Zap, ArrowRight, Globe, Video, Camera, Briefcase, Code2 } from "lucide-react";

const links = {
  Product: ["Features", "Templates", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press Kit", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  Resources: ["Documentation", "API Reference", "Status", "Community", "Tutorials"],
};

const socials = [
  { icon: Globe, label: "Twitter / X", href: "#" },
  { icon: Video, label: "YouTube", href: "#" },
  { icon: Camera, label: "Instagram", href: "#" },
  { icon: Briefcase, label: "LinkedIn", href: "#" },
  { icon: Code2, label: "GitHub", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                Frame<span className="gradient-text">AI</span>
              </span>
            </a>
            <p className="text-white/45 text-sm leading-relaxed mb-6 max-w-xs">
              The AI-powered video creation platform for creators who want to
              move fast and look incredible.
            </p>

            {/* Newsletter */}
            <p className="text-sm font-semibold text-white/70 mb-3">
              Stay in the loop
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 rounded-xl glass-card border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2.5 rounded-xl btn-primary text-white shrink-0"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-xl glass-card border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                {category}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2025 FrameAI Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm text-white/30">
            <span>Made with</span>
            <span className="text-pink-500">♥</span>
            <span>and a lot of GPU hours</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
