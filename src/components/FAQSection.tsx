"use client";

import { motion } from "framer-motion";
import Accordion from "./ui/Accordion";

const faqs = [
  {
    q: "What types of books do you promote?",
    a: "We work across all major genres, including fiction (literary, thrillers, romance), non-fiction (memoirs, self-help, business, history), academic text, and poetry. Every marketing campaign is customized to the book's specific target readership.",
  },
  {
    q: "Do you work with first-time authors?",
    a: "Yes, absolutely! We love helping debut authors establish their brand profile. We guide you through the process, from selecting category tags and managing review campaigns to coordinating launch events and media features.",
  },
  {
    q: "Can you help with PR and media visibility?",
    a: "PR is one of our primary strengths. We pitch stories, profiles, and columns to print publications, national digital magazines, and news journals to secure high-authority backlinks and recognition.",
  },
  {
    q: "Do you support interviews and podcasts?",
    a: "Yes. We arrange interviews in digital journals and magazines, and pitch you as a guest to relevant video and audio podcasts in your field.",
  },
  {
    q: "Do you provide pan India and global distribution support?",
    a: "We manage both physical bookstore distribution (placing print editions in prominent bookstore chains across India) and digital pipelines (global publishing distribution on Kindle, Apple Books, Kobo, and Google Play).",
  },
  {
    q: "Can you also market films or entertainment campaigns?",
    a: "Yes. We coordinate movie marketing campaigns, web series trailer launches, media press junkets, and social trending drives to generate public excitement and engagement.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-32 bg-base-bg">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.8fr] gap-16 lg:gap-24 items-start">
          {/* Header */}
          <div className="lg:sticky lg:top-32 flex flex-col gap-4">
            <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block">
              Support
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-green leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              Have questions about our PR, promotion plans, or distribution runs?
              Here are answers to our most common inquiries.
            </p>
          </div>

          {/* Accordion List */}
          <motion.div
            className="flex flex-col w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {faqs.map((faq, idx) => (
              <Accordion key={idx} title={faq.q} defaultOpen={idx === 0}>
                {faq.a}
              </Accordion>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
