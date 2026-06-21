"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Button from "./ui/Button";

const pillars = [
  {
    id: "book-promotions",
    tabLabel: "Book Promotions",
    title: "Complete Book Promotion & Author Branding",
    desc: "Comprehensive book marketing campaigns that build anticipation and connect your title with avid readers. We leverage review campaigns, targeted digital advertising, and book reviewer outreach to scale your author presence.",
    link: "/book-promotion",
    benefits: [
      { title: "Review Campaigns", desc: "High-volume reader reviews on Amazon and Goodreads." },
      { title: "Audience Outreach", desc: "Social media amplification designed for reader communities." },
      { title: "Author Interviews", desc: "Securing appearances on high-traffic podcasts and literary blogs." },
    ],
    visualHeader: "LITERARY AMPLIFICATION",
    visualTitle: "Turning Manuscripts Into Best-Selling Brands",
    stats: [
      { num: "500+", label: "Books Promoted" },
      { num: "98%", label: "Satisfaction Rate" },
    ],
  },
  {
    id: "pr-media",
    tabLabel: "PR & Media",
    title: "Premium PR & Media Visibility Placements",
    desc: "Elevate your reputation and authority. We build custom PR strategies that land you in major national print and digital magazines, television segments, online journals, and op-ed columns.",
    link: "/pr-media",
    benefits: [
      { title: "Magazine Features", desc: "Direct interviews in lifestyle, business, and fashion magazines." },
      { title: "Press Outreach", desc: "Features in national news dailies and digital news portals." },
      { title: "Opinion Columns", desc: "Writing and pitching narrative leadership pieces in major outlets." },
    ],
    visualHeader: "MEDIA NARRATIVE",
    visualTitle: "Commanding Authority Across National Platforms",
    stats: [
      { num: "120+", label: "Media Partners" },
      { num: "15M+", label: "Monthly Readership" },
    ],
  },
  {
    id: "distribution",
    tabLabel: "Distribution",
    title: "Pan India & Global Book Distribution Reach",
    desc: "Expand your physical and digital retail footprint. We manage the operational pipeline to get your titles stocked in leading brick-and-mortar bookstores in India and listed on global digital platforms.",
    link: "/distribution",
    benefits: [
      { title: "Retail Bookstore Stocking", desc: "Securing shelf space in prominent national bookstores." },
      { title: "Global Digital Pipelines", desc: "Distribution to Kindle, Kobo, Apple Books, and Google Play." },
      { title: "Discoverability Optimization", desc: "Enhancing metadata, descriptions, and categories for search." },
    ],
    visualHeader: "REACH EXPANSION",
    visualTitle: "Connecting Print & Digital Assets to Global Markets",
    stats: [
      { num: "200+", label: "Bookstore Locations" },
      { num: "15+", label: "Global E-Retailers" },
    ],
  },
  {
    id: "events",
    tabLabel: "Events & Launches",
    title: "High-Buzz Promotional Events & Book Launches",
    desc: "Create memorable launch experiences. From curated physical launch events and media press conferences to virtual launches, we manage the operations, guest list, and promotional buzz.",
    link: "/events-launches",
    benefits: [
      { title: "Curated Launches", desc: "Coordination of book launch programs with press coverage." },
      { title: "Social Gatherings", desc: "Connecting creators, VIPs, and publishers at exclusive events." },
      { title: "Press Conferences", desc: "Managing press announcements and media Q&A sessions." },
    ],
    visualHeader: "EVENT LOGISTICS",
    visualTitle: "Curating Moments That Capture Media Attention",
    stats: [
      { num: "80+", label: "Hosted Events" },
      { num: "5K+", label: "Media Attendees" },
    ],
  },
  {
    id: "movie-marketing",
    tabLabel: "Movie Marketing",
    title: "Entertainment Campaigns & Movie Marketing",
    desc: "Cross-platform promotion strategies for films, web series, and theatrical launches. We coordinate mass public announcements, social media trend campaigns, and media interactions to capture audience attention.",
    link: "/movie-marketing",
    benefits: [
      { title: "Social Hashtag Trending", desc: "Coordination of influencer marketing to trend trailer launches." },
      { title: "Media Press Junkets", desc: "Scheduling actor and director interviews across digital portals." },
      { title: "Promotion Planning", desc: "Designing visual campaigns that build anticipation." },
    ],
    visualHeader: "ENTERTAINMENT",
    visualTitle: "Capturing Pop-Culture Attention at Scale",
    stats: [
      { num: "15+", label: "Creative Projects" },
      { num: "50M+", label: "Social Impressions" },
    ],
  },
];

export default function FeaturedService() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const activePillar = pillars[activeTabIdx];

  return (
    <section className="py-32 bg-base-bg">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
            Core Offerings
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-primary-green mb-4">
            Our Strategic Service Pillars
          </h2>
          <p className="text-lg text-text-muted max-w-xl mx-auto leading-relaxed">
            Discover how we manage visibility across the literary, media, and
            entertainment industries.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center border-b border-primary-green/10 mb-16 overflow-x-auto pb-[1px] scrollbar-none">
          {pillars.map((pillar, idx) => (
            <button
              key={pillar.id}
              className={`bg-transparent border-none py-5 px-8 font-sans text-[1.05rem] font-semibold text-text-muted cursor-pointer relative transition-colors duration-200 hover:text-primary-green whitespace-nowrap outline-none ${
                activeTabIdx === idx
                  ? "text-primary-green after:content-[''] after:absolute after:bottom-[-1px] after:left-0 after:w-full after:h-[3px] after:bg-accent-gold"
                  : ""
              }`}
              onClick={() => setActiveTabIdx(idx)}
            >
              {pillar.tabLabel}
            </button>
          ))}
        </div>

        {/* Tab Panel Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 lg:gap-20 items-center"
          >
            {/* Left Content Column */}
            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-3xl text-primary-green font-bold">{activePillar.title}</h3>
              <p className="text-lg text-text-muted leading-relaxed">{activePillar.desc}</p>

              <ul className="list-none flex flex-col gap-4 my-4">
                {activePillar.benefits.map((benefit, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-3 text-base text-text-dark">
                    <div className="text-accent-gold mt-1 flex-shrink-0">
                      <Check size={16} />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-primary-green">{benefit.title}</span>
                      <span className="text-sm text-text-muted">{benefit.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4 mt-4">
                <Link href={activePillar.link}>
                  <Button variant="primary">Learn More</Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline">Request Plan</Button>
                </Link>
              </div>
            </div>

            {/* Right Graphics/Stats Column */}
            <div className="bg-gradient-to-br from-primary-green to-secondary-dark rounded-[20px] p-12 text-text-light flex flex-col justify-center shadow-2xl relative overflow-hidden aspect-[4/3] border border-white/5 before:content-[''] before:absolute before:-bottom-[20%] before:-right-[20%] before:w-[250px] before:h-[250px] before:rounded-full before:bg-accent-gold/10 before:blur-[50px]">
              <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest mb-4">{activePillar.visualHeader}</span>
              <h4 className="font-serif text-2xl font-bold leading-normal mb-8">{activePillar.visualTitle}</h4>
              <div className="grid grid-cols-2 gap-8 relative z-10">
                {activePillar.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="flex flex-col gap-1">
                    <span className="font-serif text-4xl font-bold text-accent-gold">{stat.num}</span>
                    <span className="text-[0.75rem] text-white/70 uppercase tracking-widest">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
