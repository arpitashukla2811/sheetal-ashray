"use client";

import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const serviceGroups = [
  {
    category: "Book Promotion Services",
    intro: "We help authors build momentum, drive ranking, and secure early reviews. Our literary division works closely with authors and publishers to plan target launch strategies, organize bulk review listings on Goodreads/Amazon, schedule deep podcast discussions, and establish op-ed series that keep readers talking.",
    services: [
      { name: "Book Promotions", details: "End-to-end digital reader campaigns targeting genre communities." },
      { name: "Bulk Reviews", details: "Coordinating verified reader reviews to build catalog credibility." },
      { name: "Book Launches", details: "Structuring physical and virtual launches to scale initial launch day sales." },
      { name: "Interviews & Podcasts", details: "Booking appearances on video/audio shows to discuss your book." },
      { name: "Opinion Series", details: "Placing columns in literary dailies and websites to establish leadership." },
    ],
    outcomes: ["Bestseller rank scaling", "Consistent reviews catalog", "Author brand establishment"],
    link: "/book-promotion",
  },
  {
    category: "PR & Media Services",
    intro: "Solidify your public authority with premium features and announcements. We build strategic PR narratives, pitching direct interviews and features to mainstream print magazines, lifestyle portals, business platforms, and TV broadcast networks. We also coordinate national announcements and book award submissions.",
    services: [
      { name: "PR & Marketing", details: "Pitching narratives and managing public relations profiles." },
      { name: "Magazine Featurings", details: "Written interviews and photo placements in digital/print magazines." },
      { name: "Media Featurings", details: "TV channel features and print newspaper press features." },
      { name: "Mass Announcements", details: "Wire releases and press distributions to leading news portals." },
      { name: "Awards & Recognitions", details: "Assisting in entries and strategic backing for creative awards." },
    ],
    outcomes: ["High-authority media features", "Widespread brand credibility", "Verified PR citations"],
    link: "/pr-media",
  },
  {
    category: "Distribution Services",
    intro: "Place your titles directly where readers buy. We manage the operational supply chain to secure physical bookshelf placement in leading bookstore chains across India. Simultaneously, we manage listing, format verification, and sales setups across global e-retailers like Kindle, Apple Books, and Kobo.",
    services: [
      { name: "Pan India Distribution", details: "Placement and marketing in physical bookstore outlets." },
      { name: "Global Book Distribution", details: "Setting up e-book listings across international digital markets." },
      { name: "Discoverability Support", details: "Metadata optimization and search-oriented catalog settings." },
    ],
    outcomes: ["Physical bookshelf presence", "Global catalog availability", "Enhanced organic sales"],
    link: "/distribution",
  },
  {
    category: "Promotion & Audience Engagement",
    intro: "Build live connection and organic buzz around your brand. We schedule, plan, and host promotional events, exclusive networking social gatherings, and social media campaigns designed to engage target fans and media professionals.",
    services: [
      { name: "Social Media Promotions", details: "Hashtag setups and influencer outreach for creative works." },
      { name: "Promotional Events", details: "Press meets, book signings, and digital interaction campaigns." },
      { name: "Social Gatherings", details: "Curated networking dinners and meetings for creators and publishers." },
    ],
    outcomes: ["Active reader community growth", "Thematic event coverage", "Viral social media trends"],
    link: "/events-launches",
  },
  {
    category: "Entertainment Marketing",
    intro: "High-buzz marketing campaigns built specifically for theatrical releases and streaming shows. We coordinate mass announcement campaigns, schedule influencer reviews, coordinate actor press junkets, and drive hashtag trends to maximize opening weekend viewer turnout.",
    services: [
      { name: "Movie Marketing", details: "Comprehensive promo campaigns for film, series, and show trailers." },
      { name: "Press Junkets", details: "Coordinating actor media interviews and reviewer screenings." },
      { name: "Hashtag Campaigns", details: "Leveraging digital networks to trend promotional milestones." },
    ],
    outcomes: ["High opening buzz", "Viral show reach", "Targeted audience engagement"],
    link: "/movie-marketing",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Our Services"
          subtitle="Explore our grouped divisions built to scale visibility, prestige, and distribution."
        />

        {/* Services Group Lists */}
        {serviceGroups.map((group, idx) => (
          <section
            key={idx}
            className={`py-24 border-b border-primary-green/5 overflow-hidden ${
              idx % 2 === 0 ? "bg-base-bg" : "bg-bg-light"
            }`}
          >
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.5fr] gap-16 items-start">
                {/* Left Side: Summary & Outcomes */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="flex flex-col gap-6"
                >
                  <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block">
                    Pillar {idx + 1}
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-primary-green">
                    {group.category}
                  </h2>
                  <p className="text-text-muted leading-relaxed text-sm md:text-base">
                    {group.intro}
                  </p>

                  <div className="flex flex-col gap-3 border-t border-primary-green/10 pt-6 mt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-green/60">
                      Pillar Outcomes:
                    </span>
                    {group.outcomes.map((outcome, oIdx) => (
                      <div key={oIdx} className="flex gap-2 items-center text-sm font-medium">
                        <Check size={14} className="text-accent-gold flex-shrink-0" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-4">
                    <Link href={group.link}>
                      <Button variant="primary" size="md">
                        Learn More
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" size="md">
                        Request Quote
                      </Button>
                    </Link>
                  </div>
                </motion.div>

                {/* Right Side: Specific Services List */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="bg-base-bg p-8 sm:p-10 rounded-2xl border border-primary-green/5 shadow-sm hover:shadow-md hover:border-accent-gold/20 hover:-translate-y-1 transition-all duration-300 flex flex-col gap-6"
                >
                  <h3 className="font-serif text-xl font-bold text-primary-green border-b border-primary-green/10 pb-4">
                    Included Services
                  </h3>
                  <div className="flex flex-col gap-6">
                    {group.services.map((service, sIdx) => (
                      <div key={sIdx} className="flex flex-col gap-1">
                        <span className="font-sans font-bold text-primary-green">
                          {service.name}
                        </span>
                        <p className="text-sm text-text-muted">
                          {service.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
