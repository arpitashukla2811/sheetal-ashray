"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface SubpageHeroProps {
  title: string;
  subtitle: string;
  category?: string;
}

export default function SubpageHero({
  title,
  subtitle,
  category,
}: SubpageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-44 pb-20 bg-gradient-to-br from-primary-green to-secondary-dark text-text-light border-b border-white/5">
      {/* Background Decorative Blur */}
      <div className="absolute -top-[10%] -left-[10%] w-[350px] h-[350px] rounded-full bg-accent-gold/5 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[450px] h-[450px] rounded-full bg-primary-green/20 blur-[100px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-3xl flex flex-col gap-4">
          <motion.div
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-gold"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="hover:text-text-light transition-colors duration-200">
              Home
            </Link>
            <span>/</span>
            {category && (
              <>
                <span>{category}</span>
                <span>/</span>
              </>
            )}
            <span className="text-text-light">{title}</span>
          </motion.div>

          <motion.h1
            className="font-serif text-4xl sm:text-5xl font-bold leading-tight"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="text-lg text-white/70 leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
