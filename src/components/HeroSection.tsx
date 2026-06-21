"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import Button from "./ui/Button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-44 pb-24 bg-gradient-to-b from-bg-light to-base-bg">
      {/* Decorative Blur Spheres */}
      <div className="absolute -top-[10%] -right-[5%] w-72 h-72 rounded-full bg-accent-gold/5 blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-[10%] -left-[5%] w-[400px] h-[400px] rounded-full bg-primary-green/3 blur-[100px] pointer-events-none" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
          {/* Text/Content Column */}
          <motion.div
            className="flex flex-col gap-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="inline-flex items-center px-5 py-2 rounded-full bg-primary-green/8 text-primary-green text-xs font-semibold tracking-wider uppercase border border-primary-green/10 w-fit mx-auto lg:mx-0"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Premium PR & Media Agency
            </motion.div>

            <motion.h1
              className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.15] text-primary-green"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Amplify Your Book, Brand & Voice with{" "}
              <span className="relative inline-block text-accent-gold after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-full after:h-1 after:bg-accent-gold/30 after:-z-10">
                Strategic PR
              </span>
            </motion.h1>

            <motion.p
              className="text-lg text-text-muted max-w-xl leading-relaxed mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Sheetal Ashray helps authors, publishers, creators, and brands
              grow visibility through strategic book promotions, PR campaigns,
              magazine features, interviews, podcasts, book launches, and global
              distribution networks.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link href="/contact">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Book a Consultation
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Visual Column */}
          <motion.div
            className="relative flex justify-center items-center group/visual"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full max-w-[480px] aspect-[4/5] rounded-[20px] overflow-hidden shadow-xl border border-accent-gold/20 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:border-accent-gold">
              <Image
                src="/hero-graphic.png"
                alt="Sheetal Ashray Literary PR and Publishing"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Premium Floating Frosted Glass Card */}
            <div className="absolute -bottom-4 -left-4 bg-white/80 backdrop-blur-md border border-white/40 rounded-2xl p-4 shadow-glass hidden md:flex items-center gap-3 z-10 hover:scale-[1.05] hover:-translate-y-1 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-primary-green flex items-center justify-center text-accent-gold">
                <Trophy size={18} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[0.65rem] font-bold text-primary-green uppercase tracking-widest">Prestige PR</span>
                <span className="text-xs font-semibold text-text-dark">Author & Book Branding</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
