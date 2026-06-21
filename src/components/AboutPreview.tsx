"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Tv, Globe, Award } from "lucide-react";
import Button from "./ui/Button";

const values = [
  {
    icon: <BookOpen size={20} />,
    title: "Author & Book Centric",
    desc: "Personalized promotions designed around the author's unique voice and content.",
  },
  {
    icon: <Tv size={20} />,
    title: "PR & Media Visibility",
    desc: "Direct connections to premium print, digital magazines, TV, and broadcast networks.",
  },
  {
    icon: <Globe size={20} />,
    title: "Global Distribution Support",
    desc: "Helping books travel across pan-India and international digital book networks.",
  },
  {
    icon: <Award size={20} />,
    title: "Prestige & Recognition",
    desc: "Strategizing nominations for national and global book awards to solidify authority.",
  },
];

export default function AboutPreview() {
  return (
    <section className="py-32 bg-base-bg">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest">
              Boutique Agency Partner
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-primary-green leading-tight">
              We Turn Stories into Cultural Influence
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              At Sheetal Ashray, we bridge the gap between creation and
              discoverability. We are not just a PR firm; we are a full-service
              launch, promotion, and distribution team dedicated to making your
              voice heard across competitive media channels.
            </p>

            <div className="flex flex-col gap-5 mt-2">
              {values.map((val, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="flex items-center justify-center w-11 h-11 rounded-full bg-bg-light text-primary-green border border-primary-green/5 flex-shrink-0">
                    {val.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[1.05rem] font-bold text-primary-green">
                      {val.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Link href="/about">
                <Button variant="primary" size="md">
                  Learn Our Story
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Visual Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="bg-primary-green text-text-light p-10 rounded-[20px] shadow-2xl relative overflow-hidden border border-white/5 before:content-['“'] before:absolute before:-top-10 before:left-4 before:font-serif before:text-[15rem] before:text-white/[0.03] before:leading-none">
              <p className="font-serif text-2xl font-light italic leading-relaxed text-[#f2dfa8] relative z-10 mb-8">
                &ldquo;True prestige is not inherited; it is built through strategic narrative and persistent visibility across print, digital, and entertainment platforms.&rdquo;
              </p>
              <div className="flex flex-col gap-1 border-l-2 border-accent-gold pl-4">
                <span className="font-semibold text-text-light">Sheetal Ashray Team</span>
                <span className="text-[0.75rem] text-white/60 uppercase tracking-wider">
                  Editorial & PR Excellence
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
