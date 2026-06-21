"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, MessageSquare } from "lucide-react";

const testimonials = [
  {
    quote: "Sheetal Ashray took my debut novel and turned it into a talking point. The book promotions, review placements, and media visibility campaigns they executed landed me on multiple podcasts and helped me hit the bestseller ranks.",
    name: "Aarav Mehta",
    role: "Bestselling Author of 'The Lost Horizon'",
    category: "Book Promotion & PR",
  },
  {
    quote: "The magazine features and print placements arranged by Sheetal Ashray were outstanding. I was interviewed in prominent digital journals, which boosted my consulting practice's credibility tremendously.",
    name: "Dr. Ananya Sharma",
    role: "Thought Leader & Corporate Coach",
    category: "Thought Leadership & PR",
  },
  {
    quote: "Their team managed my book launch event in Mumbai from start to finish. The coordination, physical retail distribution setups, and media presence were flawless. Highly recommend them for any launch project.",
    name: "Vikram Sen",
    role: "Founder, Zenith Publishing House",
    category: "Launches & Distribution",
  },
  {
    quote: "Our movie marketing campaign ran seamlessly. The digital hashtag trending drive and cast interview schedule were handled with precision, generating massive awareness leading to our release.",
    name: "Karan Johar (Placeholder)",
    role: "Producer, Zenith Cinema Projects",
    category: "Entertainment Marketing",
  },
  {
    quote: "Getting my book stocked across bookstores in India felt like a mountain until I partnered with Sheetal Ashray. Their distribution network placed my novels on major shelves within weeks.",
    name: "Preeti Shenoy (Placeholder)",
    role: "Fiction Novelist",
    category: "Retail Distribution",
  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Client Success Stories"
          subtitle="Explore the outcomes, reviews, and case summaries from authors, publishers, and brands."
        />

        {/* Testimonials List Grid */}
        <section className="py-24 bg-base-bg overflow-hidden">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-bg-light border border-primary-green/5 rounded-2xl p-10 flex flex-col gap-6 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-md hover:border-accent-gold/30 hover:-translate-y-1"
                >
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-primary-green/5 text-primary-green text-xs font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <div className="flex text-accent-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="currentColor" />
                      ))}
                    </div>
                  </div>

                  <p className="text-base text-text-muted leading-relaxed italic flex-1">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 border-t border-primary-green/10 pt-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-green/5 text-primary-green">
                      <MessageSquare size={16} />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-primary-green text-[0.95rem]">
                        {item.name}
                      </span>
                      <span className="text-xs text-text-muted">{item.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study Summary Section */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5 overflow-hidden">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Detailed Case
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                A Look Inside a Bestseller Campaign
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-base-bg p-8 sm:p-12 rounded-[20px] border border-primary-green/10 max-w-4xl mx-auto shadow-xs"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left border-b border-primary-green/10 pb-8 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-4xl font-bold text-accent-gold">60 Days</span>
                  <span className="text-xs text-text-muted uppercase tracking-wider">Campaign Runtime</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-4xl font-bold text-accent-gold">150+</span>
                  <span className="text-xs text-text-muted uppercase tracking-wider">Verified Reviews</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-4xl font-bold text-accent-gold">20+</span>
                  <span className="text-xs text-text-muted uppercase tracking-wider">Media Citations</span>
                </div>
              </div>

              <div className="text-text-muted text-sm md:text-base leading-relaxed flex flex-col gap-4">
                <h3 className="font-serif text-xl font-bold text-primary-green text-left mb-2">
                  {"Campaign Objective: Raising the Brand Profile of 'Echoes of Autumn'"}
                </h3>
                <p>
                  We designed a dual launch framework: booking the author on five digital podcasts
                  and pitching written profile stories to business and lifestyle print magazines.
                </p>
                <p>
                  Concurrently, we managed print logistics, shipping inventory directly to bookstores
                  across Delhi and Mumbai, and coordinating launch displays on front shelves.
                </p>
                <p>
                  {"The combined drive resulted in a top-10 category sales ranking on launch week and sustained organic reviews, solidifying the author's brand presence."}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}

