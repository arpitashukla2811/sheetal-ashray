"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-secondary-dark text-white/80 pt-20 pb-8 border-t border-white/5">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="font-serif text-3xl font-bold text-text-light">
              Sheetal <span className="text-accent-gold">Ashray</span>
            </Link>
            <p className="text-[0.95rem] leading-relaxed text-white/70 max-w-xs">
              A modern premium digital PR, publishing, and marketing partner
              helping authors, books, brands, and entertainment campaigns grow
              visibility and influence.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-text-light border border-white/10 transition-all duration-300 hover:bg-accent-gold hover:text-secondary-dark hover:-translate-y-1 hover:shadow-lg"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-text-light border border-white/10 transition-all duration-300 hover:bg-accent-gold hover:text-secondary-dark hover:-translate-y-1 hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-text-light border border-white/10 transition-all duration-300 hover:bg-accent-gold hover:text-secondary-dark hover:-translate-y-1 hover:shadow-lg"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-text-light border border-white/10 transition-all duration-300 hover:bg-accent-gold hover:text-secondary-dark hover:-translate-y-1 hover:shadow-lg"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-text-light relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-accent-gold">
              Company
            </h3>
            <ul className="list-none flex flex-col gap-3 mt-6">
              <li>
                <Link
                  href="/"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/testimonials"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Contact Page
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-text-light relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-accent-gold">
              Key Services
            </h3>
            <ul className="list-none flex flex-col gap-3 mt-6">
              <li>
                <Link
                  href="/book-promotion"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Book Promotion
                </Link>
              </li>
              <li>
                <Link
                  href="/pr-media"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  PR & Media Visibility
                </Link>
              </li>
              <li>
                <Link
                  href="/distribution"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Global Distribution
                </Link>
              </li>
              <li>
                <Link
                  href="/events-launches"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Launches & Events
                </Link>
              </li>
              <li>
                <Link
                  href="/movie-marketing"
                  className="text-sm text-white/70 hover:text-accent-gold transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  Movie Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Updated & Info */}
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-lg font-semibold text-text-light relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-accent-gold">
              Stay Updated
            </h3>
            <p className="text-sm text-white/70 mt-2">
              Subscribe to get exclusive promotion tips, campaign insights, and
              literary media news.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="flex rounded-full overflow-hidden border border-white/15 bg-white/5">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="flex-1 px-5 py-3 bg-transparent border-none text-text-light text-sm outline-none placeholder:text-white/40"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="bg-accent-gold text-secondary-dark border-none px-5 font-semibold text-sm cursor-pointer transition-colors duration-300 hover:bg-text-light hover:text-primary-green"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
              {subscribed && (
                <span className="text-accent-gold text-xs mt-1">
                  Thank you! You are now subscribed.
                </span>
              )}
            </form>

            <div className="flex flex-col gap-3 mt-4">
              <div className="flex items-start gap-3 text-sm">
                <Mail size={16} className="text-accent-gold flex-shrink-0 mt-0.5" />
                <span>hello@sheetalashray.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Phone size={16} className="text-accent-gold flex-shrink-0 mt-0.5" />
                <span>+91 98123 45678</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="text-accent-gold flex-shrink-0 mt-0.5" />
                <span>New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} Sheetal Ashray. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-accent-gold transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-accent-gold transition-colors duration-200">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
