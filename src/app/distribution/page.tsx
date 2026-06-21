"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Globe, MapPin, Search } from "lucide-react";

export default function DistributionPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Book Distribution Networks"
          subtitle="Expand your reach. We manage physical retail stocking in India and listing pipelines globally."
          category="Services"
        />

        {/* Overview */}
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
                  Operational Logistics
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green mb-6">
                  Get Your Book Stocked in Retail & Digital Stores
                </h2>
                <div className="text-text-muted flex flex-col gap-4 text-[1.05rem] leading-relaxed">
                  <p>
                    Writing and promoting a book is only effective if readers can easily purchase it.
                    {"Having a streamlined, operational print and digital distribution network is crucial for a book's financial and critical success."}
                  </p>
                  <p>
                    Sheetal Ashray manages the supply chains. For print, we coordinate with bookstore managers to get shelf space in leading chains across major metro cities in India. For digital, we handle formatting, metadata checks, and coordinate digital listings across global platforms.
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
                  Distribution Networks
                </h3>
                <div className="flex flex-col gap-6">
                  <div className="flex gap-4 items-start">
                    <MapPin className="text-accent-gold mt-1 flex-shrink-0" size={20} />
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-text-light">Pan India Bookstore Chains</span>
                      <span className="text-sm text-white/70">Coordinating warehouse transport, shelf placement, and regional bookstore promotions in India.</span>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Globe className="text-accent-gold mt-1 flex-shrink-0" size={20} />
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-text-light">Global Digital Outlets</span>
                      <span className="text-sm text-white/70">Automatic formatting and inventory updates across Kindle, Google Play, Apple Books, and Kobo.</span>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Search className="text-accent-gold mt-1 flex-shrink-0" size={20} />
                    <div className="flex flex-col">
                      <span className="font-sans font-bold text-text-light">Discoverability & Catalog Metadata</span>
                      <span className="text-sm text-white/70">Configuring keywords, category tags, and author profiles to scale organic search discoverability.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Detailed Points */}
        <section className="py-24 bg-bg-light border-t border-b border-primary-green/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
                Outcomes
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-green">
                A Unified Sales Pipeline
              </h2>
              <p className="text-text-muted mt-4">
                We synchronize marketing efforts with inventory levels, ensuring promotional spikes lead directly to book sales.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Physical Store Placement", desc: "Print books placed in leading bookstores in Indian metropolitan centers." },
                { title: "Worldwide Digital Setup", desc: "EPUB versions listed in over 15 digital retailers and library systems worldwide." },
                { title: "Sales Syncing", desc: "Coordinating stock availability with active digital media and review promotions." },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-base-bg p-8 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-accent-gold/15 text-primary-green flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <h3 className="font-sans font-bold text-primary-green mt-2">{item.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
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
