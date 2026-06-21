"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Discovery & Goal Understanding",
    desc: "We analyze your book manuscript, brand positioning, or project deliverables to map target reader profiles and media demographics.",
  },
  {
    num: "02",
    title: "Positioning & Campaign Strategy",
    desc: "We design a custom narrative framework, selecting pitch angles for publications, magazines, and podcast producers that fit your niche.",
  },
  {
    num: "03",
    title: "Promotion, PR & Distribution Planning",
    desc: "Our team coordinates physical bookstore stocks, schedules bulk review schedules, and pre-pitches to editors for launch features.",
  },
  {
    num: "04",
    title: "Launch, Amplification & Outreach",
    desc: "We execute the launch: scheduling interview releases, trending social hashtags, securing media featurings, and hosting launch gatherings.",
  },
  {
    num: "05",
    title: "Reporting, Visibility Support & Growth",
    desc: "We deliver full print clippings, digital feature lists, and distribution reports, planning long-tail reviews to maintain momentum.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-32 bg-base-bg">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-16 lg:gap-24 items-start">
          {/* Header Area */}
          <div className="lg:sticky lg:top-32 flex flex-col gap-4">
            <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block">
              Methodology
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green leading-tight">
              Our Campaign Lifecycle
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              We structure our book promotions, media visibility drives, and distribution
              runs into five sequential phases to ensure seamless execution.
            </p>
          </div>

          {/* Timeline List Area */}
          <div className="relative flex flex-col gap-12 pl-6 md:pl-12 border-l border-primary-green/10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                className="relative flex flex-col gap-3 group"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                {/* Number Badge Bullet */}
                <div className="absolute -left-[31px] md:-left-[55px] top-0 w-12 h-12 rounded-full bg-base-bg border-2 border-primary-green/10 flex items-center justify-center font-serif text-base font-bold text-text-muted transition-all duration-300 group-hover:border-accent-gold group-hover:bg-primary-green group-hover:text-text-light group-hover:scale-110">
                  {step.num}
                </div>

                <h3 className="font-sans text-xl font-bold text-primary-green transition-colors duration-200 group-hover:text-accent-gold pt-1">
                  {step.title}
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-text-muted">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
