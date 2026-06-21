"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "100+", label: "Campaign Concepts" },
  { value: "500+", label: "Authors Promoted" },
  { value: "Pan India", label: "Marketing & Reach" },
  { value: "Global", label: "Distribution Support" },
];

export default function TrustStrip() {
  return (
    <section className="bg-secondary-dark text-white/90 py-8 border-t border-b border-white/5 relative z-10">
      <div className="container">
        <motion.div
          className="flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between items-center gap-10 lg:gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-accent-gold">{stat.value}</span>
              <span className="text-[0.75rem] font-semibold text-white/80 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
