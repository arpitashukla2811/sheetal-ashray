"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import Footer from "@/components/Footer";
import Button from "@/components/ui/Button";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Book Promotions",
    details: "",
    budget: "Under 1 Lakh",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Inquiry Details:", formData);
    setIsSubmitted(true);
    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "Book Promotions",
      details: "",
      budget: "Under 1 Lakh",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <SubpageHero
          title="Connect With Our Team"
          subtitle="Submit your project details to request a custom PR, launch, or book promotion plan."
        />

        <section className="py-24 bg-base-bg">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-16 lg:gap-24">
              {/* Form Column */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-bg-light p-8 sm:p-12 rounded-3xl border border-primary-green/5 shadow-md"
              >
                {isSubmitted ? (
                  <div className="flex flex-col items-center text-center py-12 gap-4">
                    <CheckCircle className="text-accent-gold" size={64} />
                    <h2 className="font-serif text-3xl font-bold text-primary-green">
                      Inquiry Received Successfully!
                    </h2>
                    <p className="text-text-muted max-w-md leading-relaxed">
                      Thank you for contacting Sheetal Ashray. A campaign strategist will
                      review your project details and get in touch with you via email or
                      phone within 24 hours.
                    </p>
                    <Button variant="primary" onClick={() => setIsSubmitted(false)} className="mt-4">
                      Send Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <h2 className="font-serif text-2xl font-bold text-primary-green mb-2">
                      Submit Your Enquiry
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold"
                          placeholder="your.email@domain.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold"
                          placeholder="+91 XXXXX XXXXX"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                          Service Interested In
                        </label>
                        <select
                          name="service"
                          className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold cursor-pointer"
                          value={formData.service}
                          onChange={handleChange}
                        >
                          <option value="Book Promotions">Book Promotions</option>
                          <option value="PR & Marketing">PR & Marketing</option>
                          <option value="Magazine Featurings">Magazine Featurings</option>
                          <option value="Media Featurings">Media Featurings</option>
                          <option value="Book Launches">Book Launches</option>
                          <option value="Global Distribution of Books">Global Distribution</option>
                          <option value="Pan India Distribution">Pan India Distribution</option>
                          <option value="Movie Marketing">Movie Marketing</option>
                          <option value="Other">Other Category</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                        Project / Book / Campaign Details
                      </label>
                      <input
                        type="text"
                        name="details"
                        required
                        className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold"
                        placeholder="Book Title, Genre, Release Date, or Campaign Goals"
                        value={formData.details}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                        Estimated Budget Range (Optional)
                      </label>
                      <select
                        name="budget"
                        className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold cursor-pointer"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        <option value="Under 1 Lakh">Under ₹1,00,000</option>
                        <option value="1 Lakh to 3 Lakhs">₹1,00,000 to ₹3,00,000</option>
                        <option value="3 Lakhs to 5 Lakhs">₹3,00,000 to ₹5,00,000</option>
                        <option value="Above 5 Lakhs">Above ₹5,00,000</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-primary-green/80">
                        Detailed Message
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        required
                        className="px-5 py-3 rounded-lg border border-primary-green/10 bg-base-bg text-sm text-text-dark outline-none focus:border-accent-gold resize-none"
                        placeholder="Tell us about yourself and your marketing requirements..."
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>

                    <Button type="submit" variant="primary" fullWidth className="mt-2">
                      Send Enquiry
                    </Button>
                  </form>
                )}
              </motion.div>

              {/* Info Column */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                className="flex flex-col gap-10 justify-center"
              >
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-semibold text-accent-gold uppercase tracking-widest block">
                    Contact Info
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-primary-green leading-snug">
                    Get in Touch Directly
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    Have a quick question or want to visit our offices? Reach out using
                    our direct agency contact lines.
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-green/5 text-primary-green flex-shrink-0">
                      <Mail size={20} />
                    </div>
                    <div className="flex flex-col gap-0.5 pt-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Email Us
                      </span>
                      <span className="text-base font-bold text-primary-green">
                        hello@sheetalashray.com
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-green/5 text-primary-green flex-shrink-0">
                      <Phone size={20} />
                    </div>
                    <div className="flex flex-col gap-0.5 pt-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Call Direct
                      </span>
                      <span className="text-base font-bold text-primary-green">
                        +91 98123 45678
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-green/5 text-primary-green flex-shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div className="flex flex-col gap-0.5 pt-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                        Agency Office
                      </span>
                      <span className="text-base font-bold text-primary-green leading-relaxed">
                        New Delhi, India
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
