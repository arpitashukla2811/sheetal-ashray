"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  Megaphone,
  FileText,
  Share2,
  Tv,
  Calendar,
  Award,
  Users,
  Volume2,
  Trophy,
  Globe,
  Map,
  Film,
  Star,
  MessageSquare,
  Mic,
  PenTool,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Book Promotions",
    desc: "Elevate your book with targeted digital campaigns, reader outreach, and author marketing.",
    icon: <BookOpen size={24} />,
    link: "/book-promotion",
  },
  {
    title: "PR & Marketing",
    desc: "Build a strong brand narrative and establish authority with modern digital PR strategies.",
    icon: <Megaphone size={24} />,
    link: "/pr-media",
  },
  {
    title: "Magazine Featurings",
    desc: "Get featured in leading lifestyle, business, and literary print and digital magazines.",
    icon: <FileText size={24} />,
    link: "/pr-media",
  },
  {
    title: "Social Media Promotions",
    desc: "Amplify your message with custom content strategies designed for books and entertainment.",
    icon: <Share2 size={24} />,
    link: "/book-promotion",
  },
  {
    title: "Media Featurings",
    desc: "Position yourself as an industry expert with TV, print, and digital news features.",
    icon: <Tv size={24} />,
    link: "/pr-media",
  },
  {
    title: "Promotional Events",
    desc: "Host engaging media events, book signings, and digital promotions that drive interest.",
    icon: <Calendar size={24} />,
    link: "/events-launches",
  },
  {
    title: "Book Launches",
    desc: "Coordinate high-impact physical and virtual book launches that scale sales and visibility.",
    icon: <Award size={24} />,
    link: "/events-launches",
  },
  {
    title: "Social Gatherings",
    desc: "Curate exclusive networks of authors, publishers, and media figures in custom events.",
    icon: <Users size={24} />,
    link: "/events-launches",
  },
  {
    title: "Mass Announcement",
    desc: "Broadcast major updates, press releases, and national brand news quickly to major publications.",
    icon: <Volume2 size={24} />,
    link: "/pr-media",
  },
  {
    title: "Awards & Recognitions",
    desc: "Strategize nominations for prestigious national and international literary and creative awards.",
    icon: <Trophy size={24} />,
    link: "/pr-media",
  },
  {
    title: "Global Distribution of Books",
    desc: "Make your titles available across global digital book publishing platforms and libraries.",
    icon: <Globe size={24} />,
    link: "/distribution",
  },
  {
    title: "Pan India Marketing & Distribution",
    desc: "Expand your physical bookstore shelf presence and localized marketing networks in India.",
    icon: <Map size={24} />,
    link: "/distribution",
  },
  {
    title: "Movie Marketing",
    desc: "Generate buzz and create anticipation for film launches, trailers, and entertainment campaigns.",
    icon: <Film size={24} />,
    link: "/movie-marketing",
  },
  {
    title: "Bulk Reviews",
    desc: "Coordinate genuine review campaigns across Goodreads, Amazon, and prominent blogs.",
    icon: <Star size={24} />,
    link: "/book-promotion",
  },
  {
    title: "Interviews",
    desc: "Secure deep-dive conversations in written journals, magazines, and digital news forums.",
    icon: <MessageSquare size={24} />,
    link: "/pr-media",
  },
  {
    title: "Podcast",
    desc: "Get scheduled on popular audio and video podcasts to discuss your story and expertise.",
    icon: <Mic size={24} />,
    link: "/book-promotion",
  },
  {
    title: "Opinion Series",
    desc: "Author high-impact columns and op-eds to build narrative leadership in key publications.",
    icon: <PenTool size={24} />,
    link: "/pr-media",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function ServiceGrid() {
  return (
    <section className="py-32 bg-bg-light" id="services-grid">
      <div className="container">
        <div className="text-center mb-20">
          <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
            What We Do
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-primary-green mb-4">
            Full-Service Media & Promotions Agency
          </h2>
          <p className="text-lg text-text-muted max-w-xl mx-auto leading-relaxed">
            From manuscript launches to media positioning and film campaigns, we provide
            the tools and access you need to expand your reach.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-base-bg border border-primary-green/10 rounded-2xl p-10 flex flex-col h-full transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:shadow-lg hover:border-accent-gold/40 group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-green/5 text-primary-green flex items-center justify-center mb-6 transition-all duration-400 group-hover:bg-primary-green group-hover:text-text-light group-hover:rotate-6">
                {service.icon}
              </div>
              <h3 className="font-sans text-[1.25rem] font-bold text-primary-green mb-3">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-muted mb-6 flex-1">
                {service.desc}
              </p>
              <Link
                href={service.link}
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-green transition-colors duration-200 group-hover:text-accent-gold"
              >
                Learn More{" "}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
