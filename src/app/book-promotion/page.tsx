"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Star, Mic, Share2, Award } from "lucide-react";

export default function BookPromotionPage() {
  const pillars = [
    {
      icon: <Award className="text-accent-gold" size={24} />,
      title: "Launch Strategy & Timeline",
      desc: "We coordinate a 60-day promotional plan spanning pre-order setups, reviewer copies distribution, launch day sales scaling, and long-tail post-launch momentum.",
    },
    {
      icon: <Star className="text-accent-gold" size={24} />,
      title: "Verified Reader Reviews",
      desc: "We coordinate bulk review campaigns with genuine reader groups on Amazon, Goodreads, and prominent blogs, helping build immediate buyer trust.",
    },
    {
      icon: <Mic className="text-accent-gold" size={24} />,
      title: "Author Podcasts & Interviews",
      desc: "We pitch and schedule you on popular audio and video podcasts, securing deep interviews to talk about your book and message.",
    },
    {
      icon: <Share2 className="text-accent-gold" size={24} />,
      title: "Social Media Book Buzz",
      desc: "Our content team coordinates graphic sets, quote cards, video clips, and targeted ads on platforms like Instagram (Bookstagram) and YouTube.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Book Promotion Campaigns"
          subtitle="Build visibility, secure reviews, and connect your novel with targeted reader communities."
          category="Services"
        />

        {/* Detailed Explanation */}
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
                  Overview
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green mb-6">
                  Making Your Title Discoverable in a Crowded Market
                </h2>
                <div className="text-text-muted flex flex-col gap-4 text-[1.05rem] leading-relaxed">
                  <p>
                    Writing a great book is only half the battle. Discoverability is the primary
                    hurdle for modern authors. With millions of books published annually, a title needs a structured, targeted visibility strategy to escape obscurity.
                  </p>
                  <p>
                    Sheetal Ashray designs book promotion campaigns that bypass generic ads. We focus on putting your book directly in front of avid readers, securing catalog reviews, and booking you on digital shows to build your author reputation.
                  </p>
                  <p>
                    Whether you are self-published or working with an indie press, we design a customized marketing framework to help scale your sales rank and reader base.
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
                  Included Features
                </h3>
                <ul className="list-none flex flex-col gap-4">
                  {[
                    "Goodreads & Amazon reviewer lists setup",
                    "Custom author quote graphic sets",
                    "Bookstagram influencer drives",
                    "Metadata & category setups on Amazon",
                    "Video trailer promo templates",
                    "Long-tail review monitoring",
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
                      Get Book Promotion Plan
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Pillars Grid */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5">
          <div className="container">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Our Process
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                How We Promote Your Book
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {pillars.map((pill, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-base-bg p-10 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-green/5 flex items-center justify-center text-primary-green group-hover:bg-accent-gold group-hover:text-secondary-dark transition-colors duration-300">
                    {pill.icon}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-primary-green">
                    {pill.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {pill.desc}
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
