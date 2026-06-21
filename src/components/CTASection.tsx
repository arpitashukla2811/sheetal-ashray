"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "./ui/Button";

interface CTASectionProps {
  title?: string;
  desc?: string;
}

export default function CTASection({
  title = "Ready to Take Your Book, Brand or Campaign to a Wider Audience?",
  desc = "Contact us today to receive a personalized promotion plan tailored to your project goals, distribution needs, and media targets.",
}: CTASectionProps) {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-green to-secondary-dark text-text-light relative overflow-hidden border-t border-b border-white/5">
      {/* Background Decorative Blur */}
      <div className="absolute -top-[20%] -left-[10%] w-[400px] h-[400px] rounded-full bg-accent-gold/5 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-primary-green/20 blur-[120px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
          <motion.h2
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {title}
          </motion.h2>
          
          <motion.p
            className="text-lg text-white/70 max-w-xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {desc}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mt-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link href="/contact">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Get a Promotion Plan
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-text-light border-white hover:bg-white hover:text-primary-green">
                Talk to Our Team
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
