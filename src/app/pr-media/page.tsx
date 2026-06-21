"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Newspaper, Tv, FileText, Award } from "lucide-react";

export default function PRMediaPage() {
  const points = [
    {
      icon: <FileText className="text-accent-gold" size={24} />,
      title: "Magazine Features & Profiles",
      desc: "Get interviewed and featured in leading digital and print lifestyle, business, and literature magazines, establishing authority in your field.",
    },
    {
      icon: <Tv className="text-accent-gold" size={24} />,
      title: "Media Features & Broadcasts",
      desc: "Coordinate features in national newspapers, digital news portals, and television segments to drive organic brand visibility.",
    },
    {
      icon: <Newspaper className="text-accent-gold" size={24} />,
      title: "Ghostwritten Opinion Series",
      desc: "Our copy team drafts high-impact columns and op-eds, securing spots in national dailies to position you as an industry thought leader.",
    },
    {
      icon: <Award className="text-accent-gold" size={24} />,
      title: "National Awards & Recognition",
      desc: "Identify, prepare, and manage nominations for prestigious national and international creative and literary awards.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="PR & Media Visibility"
          subtitle="Establish narrative leadership, build public authority, and command attention in major publications."
          category="Services"
        />

        {/* Story Section */}
        <section className="py-24 bg-base-bg overflow-hidden">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1.2fr] gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                  Branding Strategy
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green mb-6">
                  Build a Trusted Public Reputation
                </h2>
                <div className="text-text-muted flex flex-col gap-4 text-[1.05rem] leading-relaxed">
                  <p>
                    In the modern digital economy, credibility is the ultimate currency. How you are
                    positioned across media outlets directly dictates your business, book sales, and professional consulting power.
                  </p>
                  <p>
                    Sheetal Ashray designs narrative-driven PR campaigns.
                  </p>
                  <p>
                    {"We don't just send out spam press releases; we pitch curated, human-centric angles to journalists, columnists, and magazine editors."}
                  </p>
                  <p>
                    By placing features, columns, and profile stories in prominent print and digital news sites, we establish you as a leader, driving long-term reputation value.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-bg-light p-10 rounded-[20px] border border-primary-green/5 shadow-md"
              >
                <h3 className="font-serif text-2xl font-bold text-primary-green mb-6">
                  PR Capabilities
                </h3>
                <ul className="list-none flex flex-col gap-4">
                  {[
                    "National press release distribution",
                    "Print magazine interview pitches",
                    "Ghostwritten op-ed placement",
                    "National TV channel segments pitching",
                    "Strategic awards nomination management",
                    "Media kit and profile creation",
                  ].map((feat, idx) => (
                    <li key={idx} className="flex gap-2 items-center text-sm font-medium">
                      <Check size={14} className="text-accent-gold flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link href="/contact">
                    <Button variant="primary" fullWidth>
                      Talk to a PR Strategist
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5">
          <div className="container">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Outlets
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                Our PR & Media Channels
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {points.map((pt, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-base-bg p-10 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-green/5 flex items-center justify-center text-primary-green group-hover:bg-accent-gold group-hover:text-secondary-dark transition-colors duration-300">
                    {pt.icon}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-primary-green">
                    {pt.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {pt.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
