"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Calendar, Users, Award } from "lucide-react";

export default function EventsLaunchesPage() {
  const steps = [
    {
      icon: <Award className="text-accent-gold" size={24} />,
      title: "Book Launch Ceremonies",
      desc: "We coordinate launch days: scheduling panels with guest dignitaries, managing RSVP lists, and arranging print press coverage.",
    },
    {
      icon: <Calendar className="text-accent-gold" size={24} />,
      title: "Press Conferences & Signings",
      desc: "Establish direct connections with local readers and reporters through scheduled press conferences and bookstore signings.",
    },
    {
      icon: <Users className="text-accent-gold" size={24} />,
      title: "Boutique Social Gatherings",
      desc: "Curate exclusive networking gatherings with regional authors, prominent publishers, journalists, and media figures.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Launches & Curated Events"
          subtitle="From physical book launches to media press conferences, we manage buzz-building campaigns and event operations."
          category="Services"
        />

        {/* Overview */}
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
                  Live Campaigns
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green mb-6">
                  Coordinate Memorable Creative Milestones
                </h2>
                <div className="text-text-muted flex flex-col gap-4 text-[1.05rem] leading-relaxed">
                  <p>
                    A launch event is more than a gathering; it is a primary media hook. Having a physical launch presence, press conferences, and structured VIP networking provides the initial media coverage needed to start a PR campaign.
                  </p>
                  <p>
                    Sheetal Ashray manages the complete operational timeline. We handle dignitary bookings, schedule moderators, coordinate with print reporters, design promotional graphic layouts, and distribute press kits to mainstream newsrooms.
                  </p>
                  <p>
                    Whether hosting a physical book launch in Delhi/Mumbai or running a high-buzz virtual launch on video channels, we ensure your event meets premium standards.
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
                  Event Operations
                </h3>
                <ul className="list-none flex flex-col gap-4">
                  {[
                    "Physical venue & stage coordination",
                    "Dignitary invitation management",
                    "Print & digital media press coverage invitation",
                    "Virtual broadcast live streaming setup",
                    "Media kits & brochure designs",
                    "Post-event press release distribution",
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
                      Schedule Event Setup
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories grid */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5">
          <div className="container">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Curations
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                Our Curated Events
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-base-bg p-8 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-green/5 flex items-center justify-center text-primary-green group-hover:bg-accent-gold group-hover:text-secondary-dark transition-colors duration-300">
                    {step.icon}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-primary-green">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {step.desc}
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

