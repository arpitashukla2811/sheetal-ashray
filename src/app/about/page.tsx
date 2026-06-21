"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, Target, Compass, Sparkles } from "lucide-react";

export default function About() {
  const differentiators = [
    {
      icon: <Target className="text-accent-gold" size={24} />,
      title: "Result-Oriented Strategy",
      desc: "We focus on real metrics: reviews, shelf space, and placements in high-authority channels, not vanity impressions.",
    },
    {
      icon: <Compass className="text-accent-gold" size={24} />,
      title: "All-in-One Operations",
      desc: "We run your book's distribution networks alongside PR, launches, and digital reviews, creating a single aligned pipeline.",
    },
    {
      icon: <Sparkles className="text-accent-gold" size={24} />,
      title: "Boutique Quality",
      desc: "We limit our active campaigns monthly to ensure our account leads provide dedicated daily support to every client.",
    },
  ];

  const targetSegments = [
    { name: "Authors", role: "Debut and established novelists seeking reader engagement and brand positioning." },
    { name: "Publishers", role: "Indie and mainstream publishing firms seeking local marketing and distribution runs." },
    { name: "Thought Leaders", role: "Coaches, consultants, and public figures looking to leverage books for authority." },
    { name: "Creators & Artists", role: "Innovators establishing cross-platform presence and media narratives." },
    { name: "Entertainment Projects", role: "Producers requiring buzz-building campaigns for show and film releases." },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="About Sheetal Ashray"
          subtitle="We are a boutique PR, promotion, and distribution agency built to establish creative authority."
        />

        {/* Brand Story Section */}
        <section className="py-24 bg-base-bg overflow-hidden">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                  Our Origins
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green mb-6">
                  Building the Bridge Between Stories & Markets
                </h2>
                <div className="text-text-muted flex flex-col gap-4 text-[1.05rem] leading-relaxed">
                  <p>
                    Sheetal Ashray was founded on a simple insight: thousands of incredible
                    books, movies, and ideas go unnoticed simply due to a lack of aligned marketing
                    and distribution. Creators excel at making; they should not have to struggle
                    with retail channels or pitching editors.
                  </p>
                  <p>
                    We built Sheetal Ashray to solve this mismatch. We combine digital promotions, physical bookstore stocking, magazine featurings, podcast bookings, and opinion columns under a single strategic umbrella.
                  </p>
                  <p>
                    Today, we serve a growing roster of authors, publishers, thought leaders,
                    and creators who trust us to manage their voice, reputation, and reach.
                  </p>
                </div>
              </motion.div>

              {/* Story Quote Panel */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-primary-green to-secondary-dark text-text-light p-10 sm:p-12 rounded-[20px] shadow-xl border border-white/5 relative overflow-hidden"
              >
                <h3 className="font-serif text-2xl font-bold text-[#f2dfa8] mb-6">
                  Our Mission & Purpose
                </h3>
                <p className="text-white/80 leading-relaxed mb-6">
                  To empower creators and companies by providing high-fidelity promotion
                  strategies, national PR pipelines, and retail distribution support. We
                  believe every profound story deserves structured discoverability.
                </p>
                <div className="flex flex-col gap-4 border-t border-white/10 pt-6 mt-6">
                  <div className="flex gap-3 items-start">
                    <Check size={16} className="text-accent-gold mt-1 flex-shrink-0" />
                    <span>Focus on long-term authority and brand value.</span>
                  </div>
                  <div className="flex gap-3 items-start">
                    <Check size={16} className="text-accent-gold mt-1 flex-shrink-0" />
                    <span>Clear execution timelines and transparent metrics.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What Makes Us Different */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5">
          <div className="container">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Why We Excel
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                What Sets Us Apart
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {differentiators.map((diff, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-base-bg p-8 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-green/5 flex items-center justify-center text-primary-green group-hover:bg-accent-gold group-hover:text-secondary-dark transition-colors duration-300">
                    {diff.icon}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-primary-green">
                    {diff.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {diff.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Work With */}
        <section className="py-24 bg-base-bg">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                  Client Profile
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green leading-tight">
                  Who We Serve
                </h2>
                <p className="text-text-muted mt-4 leading-relaxed">
                  We specialize in crafting visibility frameworks for authors, corporate
                  innovators, publishing outlets, and theatrical marketing projects.
                </p>
              </motion.div>

              <div className="flex flex-col gap-6">
                {targetSegments.map((segment, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.05 }}
                    className="flex flex-col sm:flex-row gap-3 sm:gap-6 items-start border-b border-primary-green/10 pb-6"
                  >
                    <span className="font-serif text-lg font-bold text-accent-gold sm:w-36 flex-shrink-0">
                      {segment.name}
                    </span>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {segment.role}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
