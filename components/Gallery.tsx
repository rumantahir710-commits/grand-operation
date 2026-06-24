"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Play, Eye } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

const videos = [
  {
    title: "Product Launch Reel",
    category: "Marketing",
    duration: "1:24",
    views: "2.4M",
    gradient: "from-purple-600 via-pink-600 to-orange-500",
  },
  {
    title: "Travel Vlog: Tokyo",
    category: "Travel",
    duration: "8:12",
    views: "890K",
    gradient: "from-cyan-600 via-blue-600 to-purple-600",
  },
  {
    title: "AI Explainer Video",
    category: "Education",
    duration: "3:47",
    views: "1.1M",
    gradient: "from-lime-600 via-cyan-500 to-blue-600",
  },
  {
    title: "Brand Story Film",
    category: "Branding",
    duration: "2:30",
    views: "540K",
    gradient: "from-orange-600 via-pink-500 to-purple-600",
  },
  {
    title: "Fitness Transformation",
    category: "Lifestyle",
    duration: "4:15",
    views: "3.2M",
    gradient: "from-rose-600 via-pink-600 to-fuchsia-600",
  },
  {
    title: "SaaS Product Demo",
    category: "Tech",
    duration: "5:03",
    views: "760K",
    gradient: "from-indigo-600 via-violet-600 to-purple-600",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-cyan-400 uppercase tracking-widest mb-4">
            Showcase
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Videos made with{" "}
            <span className="gradient-text-cyan">FrameAI</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Real creators. Real results. These videos were made entirely with
            FrameAI — no editing software needed.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {videos.map((v, i) => (
            <motion.div
              key={v.title}
              variants={fadeUp}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="relative rounded-3xl overflow-hidden cursor-pointer group aspect-video"
            >
              {/* Gradient thumbnail */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${v.gradient} opacity-80`}
              />
              {/* Noise texture overlay */}
              <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjY1IiBudW1PY3RhdmVzPSIzIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4xNSIvPjwvc3ZnPg==')]" />

              {/* Play button */}
              <motion.div
                animate={{ scale: hovered === i ? 1 : 0.8, opacity: hovered === i ? 1 : 0.6 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </motion.div>

              {/* Overlay on hover */}
              <motion.div
                animate={{ opacity: hovered === i ? 1 : 0 }}
                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
              />

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/60 to-transparent">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-bold text-sm">{v.title}</p>
                    <p className="text-white/50 text-xs mt-0.5">{v.category}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-white/60 text-xs">{v.duration}</span>
                    <span className="flex items-center gap-1 text-white/60 text-xs">
                      <Eye className="w-3 h-3" />
                      {v.views}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
