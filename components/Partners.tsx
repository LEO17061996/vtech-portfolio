"use client";

import { motion } from "framer-motion";

const partners = [
  "KEYENCE",
  "COGNEX",
  "SIEMENS",
  "MITSUBISHI",
  "OMRON",
  "BECKHOFF",
  "BASLER",
  "HIKVISION",
  "WEINTEK",
  "PROFACE",
  "DELTA",
  "ABB",
];

export default function Partners() {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary text-sm font-semibold tracking-wider uppercase">
            Đối tác
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Hợp tác cùng{" "}
            <span className="gradient-text">thương hiệu hàng đầu</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-2xl mx-auto">
            Đại lý phân phối và tích hợp giải pháp từ các hãng công nghiệp uy
            tín toàn cầu.
          </p>
        </motion.div>
      </div>

      {/* Infinite Scroll Carousel */}
      <div className="relative overflow-hidden py-8">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />

        <div className="flex animate-scroll-left">
          {doubled.map((partner, i) => (
            <div
              key={`${partner}-${i}`}
              className="flex-shrink-0 mx-6 w-48 h-24 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/10 transition-all group cursor-default"
            >
              <span className="text-white/30 font-bold text-lg tracking-wider group-hover:text-white/60 transition-colors">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
