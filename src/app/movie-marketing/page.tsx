"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, Film, Flame, MonitorPlay } from "lucide-react";

export default function MovieMarketingPage() {
  const categories = [
    {
      icon: <Film className="text-accent-gold" size={24} />,
      title: "Trailer & Launch Campaigns",
      desc: "Coordinate mass media announcements and press releases across entertainment outlets to drive trailer release day views.",
    },
    {
      icon: <Flame className="text-accent-gold" size={24} />,
      title: "Influencer Trending drives",
      desc: "Manage micro-influencer and fan-group networks to trend movie hashtags and launch promo clips on social platforms.",
    },
    {
      icon: <MonitorPlay className="text-accent-gold" size={24} />,
      title: "Press Junkets & Interviews",
      desc: "Plan and book actor/director media tours, scheduling interviews across leading YouTube channels, radio programs, and digital entertainment portals.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Movie & Show Marketing"
          subtitle="Generate opening weekend buzz, trend hashtag campaigns, and manage actor media tours."
          category="Services"
        />

        {/* Story */}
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
                  Entertainment Campaigns
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green mb-6">
                  Build Hype That Drives Ticket Sales & Streaming Views
                </h2>
                <div className="text-text-muted flex flex-col gap-4 text-[1.05rem] leading-relaxed">
                  <p>
                    The success of creative projects—whether an independent cinema production, a streaming series, or a regional movie release—depends heavily on the initial launch weekend buzz.
                  </p>
                  <p>
                    Sheetal Ashray designs entertainment marketing campaigns. We utilize a combination of influencer hashtag planning, trailer release wire announcements, and targeted actor media interviews to command pop-culture attention.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-primary-green to-secondary-dark text-text-light p-10 rounded-[20px] shadow-xl border border-white/5"
              >
                <h3 className="font-serif text-xl font-bold text-[#f2dfa8] mb-6">
                  Campaign Elements
                </h3>
                <ul className="list-none flex flex-col gap-4">
                  {[
                    "Trailer release wire announcements",
                    "Trending hashtag campaigns coordination",
                    "Actor and crew press junkets bookings",
                    "Entertainment reviewer screenings coordination",
                    "Fan community engagement templates",
                    "Cross-promotional content planning",
                  ].map((feat, idx) => (
                    <li key={idx} className="flex gap-2 items-center text-sm font-medium">
                      <Check size={14} className="text-accent-gold flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5">
          <div className="container">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Pillars
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                Entertainment Visibility Pillars
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {categories.map((cat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-base-bg p-8 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-green/5 flex items-center justify-center text-primary-green group-hover:bg-accent-gold group-hover:text-secondary-dark transition-colors duration-300">
                    {cat.icon}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-primary-green">
                    {cat.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {cat.desc}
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

