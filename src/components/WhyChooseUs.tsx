"use client";

import { motion } from "framer-motion";
import {
  Sliders,
  FolderOpen,
  Compass,
  UserCheck,
  Network,
  BarChart3,
} from "lucide-react";

const reasons = [
  {
    icon: <Sliders size={20} />,
    title: "Strategic Campaign Planning",
    desc: "Every campaign is mapped to the author's target readers, ensuring zero budget is wasted on generic spam.",
  },
  {
    icon: <FolderOpen size={20} />,
    title: "All Services Under One Roof",
    desc: "From digital book promotion and physical bookstore distribution to national PR campaigns.",
  },
  {
    icon: <Compass size={20} />,
    title: "High-End Branding Focus",
    desc: "We focus on premium editorial placement and positioning, keeping your brand profile respected and clear.",
  },
  {
    icon: <UserCheck size={20} />,
    title: "Personalized Support",
    desc: "Direct communication channels and dedicated account leads that monitor campaigns weekly.",
  },
  {
    icon: <Network size={20} />,
    title: "Extensive Media Network",
    desc: "Direct access to mainstream media houses, editors, TV channels, podcasts, and digital news portals.",
  },
  {
    icon: <BarChart3 size={20} />,
    title: "Transparent Reporting",
    desc: "We provide complete, clear lists of features, distribution logs, and media metrics upon completion.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-bg-light">
      <div className="container">
        <div className="text-center mb-20">
          <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block mb-2">
            Our Advantages
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.8rem] font-bold text-primary-green mb-4">
            Why Choose Sheetal Ashray?
          </h2>
          <p className="text-lg text-text-muted max-w-xl mx-auto leading-relaxed">
            We combine publishing experience, PR connections, and distribution networks
            to establish authority.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-base-bg border border-primary-green/10 rounded-2xl p-12 flex flex-col h-full transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:shadow-lg hover:border-accent-gold/40 group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary-green/5 text-primary-green flex items-center justify-center mb-6 transition-colors duration-200 group-hover:bg-accent-gold group-hover:text-secondary-dark">
                {reason.icon}
              </div>
              <h3 className="font-sans text-lg font-bold text-primary-green mb-3">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-muted">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
