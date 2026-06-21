"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowUpRight } from "lucide-react";

const reviews = [
  {
    category: "Author Promotion Success",
    text: "Sheetal Ashray took my debut novel and turned it into a talking point. The book promotions, review placements, and media visibility campaigns they executed landed me on multiple podcasts and helped me hit the bestseller ranks.",
    name: "Aarav Mehta",
    title: "Bestselling Author of 'The Lost Horizon'",
  },
  {
    category: "Media Visibility Experience",
    text: "The magazine features and print placements arranged by Sheetal Ashray were outstanding. I was interviewed in prominent digital journals, which boosted my consulting practice's credibility tremendously.",
    name: "Dr. Ananya Sharma",
    title: "Thought Leader & Corporate Coach",
  },
  {
    category: "Book Launch Support",
    text: "Their team managed my book launch event in Mumbai from start to finish. The coordination, physical retail distribution setups, and media presence were flawless. Highly recommend them for any launch project.",
    name: "Vikram Sen",
    title: "Founder, Zenith Publishing House",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-32 bg-bg-light">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 lg:gap-20">
          {/* Reviews Column */}
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block">
                Success Stories
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-primary-green leading-tight">
                What Our Clients Say
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              {reviews.map((rev, idx) => (
                <motion.div
                  key={idx}
                  className="bg-base-bg border border-primary-green/5 rounded-2xl p-8 shadow-sm flex flex-col gap-4 relative overflow-hidden transition-all duration-300 hover:shadow-md hover:border-accent-gold/30"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-green/5 text-primary-green text-xs font-bold uppercase tracking-wider">
                      {rev.category}
                    </span>
                    <div className="flex text-accent-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>

                  <p className="text-base text-text-muted leading-relaxed italic">
                    &ldquo;{rev.text}&rdquo;
                  </p>

                  <div className="flex flex-col gap-0.5 border-l-2 border-accent-gold pl-4 mt-2">
                    <span className="font-bold text-primary-green text-[0.95rem]">{rev.name}</span>
                    <span className="text-xs text-text-muted">{rev.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Case Study Column */}
          <div className="lg:sticky lg:top-32 flex flex-col gap-6">
            <div className="bg-gradient-to-br from-primary-green to-secondary-dark text-text-light p-10 rounded-[20px] shadow-2xl relative overflow-hidden aspect-[4/5] flex flex-col justify-between border border-white/5 before:content-[''] before:absolute before:-top-20 before:-left-20 before:w-60 before:h-60 before:rounded-full before:bg-accent-gold/5 before:blur-[60px]">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest">
                  Featured Case Study
                </span>
                <h3 className="font-serif text-2xl font-bold leading-snug">
                  {"From Draft to National Visibility: The Story of 'Echoes of Autumn'"}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed mt-2">
                  Discover how Sheetal Ashray planned a 60-day campaign that combined
                  bulk reviews, magazine features, a physical Delhi launch event, and
                  pan-India physical distribution to land a debut novel on the national bestseller list.
                </p>
              </div>

              <div className="flex flex-col gap-6 relative z-10">
                <div className="grid grid-cols-2 gap-4 border-t border-b border-white/10 py-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-serif text-2xl font-bold text-accent-gold">2.5x</span>
                    <span className="text-[0.65rem] text-white/50 uppercase tracking-wider">Sales Multiplier</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-serif text-2xl font-bold text-accent-gold">15+</span>
                    <span className="text-[0.65rem] text-white/50 uppercase tracking-wider">Media Features</span>
                  </div>
                </div>

                <Link
                  href="/testimonials"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent-gold hover:text-text-light transition-colors duration-200"
                >
                  View Case Study <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
