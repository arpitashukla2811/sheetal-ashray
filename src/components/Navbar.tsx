"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

interface SubmenuItem {
  label: string;
  path: string;
}

interface NavItem {
  label: string;
  path: string;
  submenu?: SubmenuItem[];
}

const navItems: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  {
    label: "Services",
    path: "/services",
    submenu: [
      { label: "Services Overview", path: "/services" },
      { label: "Book Promotion", path: "/book-promotion" },
      { label: "PR & Media Visibility", path: "/pr-media" },
      { label: "Retail & Global Distribution", path: "/distribution" },
      { label: "Launches & Curated Events", path: "/events-launches" },
      { label: "Movie & Show Marketing", path: "/movie-marketing" },
    ],
  },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled || pathname !== "/"
            ? "py-4 bg-primary-green/90 backdrop-blur-md shadow-md border-b border-white/5"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className={`font-serif text-2xl font-bold tracking-tight transition-colors duration-300 ${
              isScrolled || pathname !== "/" ? "text-text-light" : "text-primary-green"
            }`}
            onClick={closeMobileMenu}
          >
            Sheetal <span className="text-accent-gold">Ashray</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.path);

              if (item.submenu) {
                return (
                  <div key={item.label} className="relative group py-2">
                    <Link
                      href={item.path}
                      className={`text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-accent-gold after:transition-all after:duration-200 ${
                        isActive
                          ? "text-accent-gold after:w-full"
                          : "after:w-0 hover:after:w-full " +
                            (isScrolled || pathname !== "/"
                              ? "text-white/85 hover:text-accent-gold"
                              : "text-primary-green hover:text-accent-gold")
                      }`}
                    >
                      {item.label}
                      <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180 opacity-70" />
                    </Link>

                    {/* Dropdown Card */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-secondary-dark/95 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl opacity-0 invisible translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 z-50">
                      <div className="flex flex-col gap-1">
                        {item.submenu.map((sub) => {
                          const isSubActive = pathname === sub.path;
                          return (
                            <Link
                              key={sub.path}
                              href={sub.path}
                              className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 block ${
                                isSubActive
                                  ? "bg-accent-gold text-secondary-dark font-bold"
                                  : "text-white/80 hover:bg-white/5 hover:text-accent-gold hover:translate-x-1"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`text-sm font-medium transition-colors duration-200 relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-accent-gold after:transition-all after:duration-200 ${
                    isActive
                      ? "text-accent-gold after:w-full"
                      : "after:w-0 hover:after:w-full " +
                        (isScrolled || pathname !== "/"
                          ? "text-white/85 hover:text-accent-gold"
                          : "text-primary-green hover:text-accent-gold")
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border border-transparent cursor-pointer hover:-translate-y-0.5 shadow-sm hover:shadow-md ${
                isScrolled || pathname !== "/"
                  ? "bg-accent-gold text-secondary-dark hover:bg-text-light hover:text-primary-green"
                  : "bg-primary-green text-text-light hover:bg-accent-gold hover:text-secondary-dark"
              }`}
            >
              Get Promotion Plan
            </Link>
          </div>

          {/* Burger Button */}
          <button
            className="flex lg:hidden flex-col justify-between w-6 h-[18px] bg-transparent border-none cursor-pointer z-50 outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            <span
              className={`w-full h-0.5 transition-all duration-300 ${
                isMobileMenuOpen
                  ? "rotate-45 translate-y-[5px] bg-text-light"
                  : isScrolled || pathname !== "/"
                  ? "bg-text-light"
                  : "bg-primary-green"
              }`}
            ></span>
            <span
              className={`w-full h-0.5 transition-all duration-300 ${
                isMobileMenuOpen ? "opacity-0" : isScrolled || pathname !== "/" ? "bg-text-light" : "bg-primary-green"
              }`}
            ></span>
            <span
              className={`w-full h-0.5 transition-all duration-300 ${
                isMobileMenuOpen
                  ? "-rotate-45 -translate-y-[7px] bg-text-light"
                  : isScrolled || pathname !== "/"
                  ? "bg-text-light"
                  : "bg-primary-green"
              }`}
            ></span>
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-xs z-40 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeMobileMenu}
      />

      {/* Mobile Menu Drawer */}
      <aside
        className={`fixed top-0 right-0 h-screen w-[300px] bg-secondary-dark z-45 flex flex-col pt-32 px-10 gap-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-2xl ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {navItems.map((item) => {
          const isActive =
            item.path === "/"
              ? pathname === "/"
              : pathname.startsWith(item.path);

          if (item.submenu) {
            return (
              <div key={item.label} className="flex flex-col gap-2">
                <button
                  className="flex items-center justify-between text-left text-lg font-medium text-text-light hover:text-accent-gold transition-colors duration-200 bg-transparent border-none cursor-pointer p-0"
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${
                      isMobileServicesOpen ? "rotate-180 text-accent-gold" : "text-white/60"
                    }`}
                  />
                </button>

                {/* Collapsible Mobile Submenu */}
                <div
                  className={`flex flex-col pl-4 gap-2.5 overflow-hidden transition-all duration-300 ${
                    isMobileServicesOpen ? "max-h-[300px] mt-2" : "max-h-0"
                  }`}
                >
                  {item.submenu.map((sub) => {
                    const isSubActive = pathname === sub.path;
                    return (
                      <Link
                        key={sub.path}
                        href={sub.path}
                        className={`text-sm font-medium transition-colors duration-200 ${
                          isSubActive ? "text-accent-gold" : "text-white/60 hover:text-accent-gold"
                        }`}
                        onClick={closeMobileMenu}
                      >
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          }

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`text-lg font-medium transition-colors duration-200 ${
                isActive ? "text-accent-gold" : "text-text-light hover:text-accent-gold"
              }`}
              onClick={closeMobileMenu}
            >
              {item.label}
            </Link>
          );
        })}
        <Link
          href="/contact"
          className="mt-4 bg-accent-gold text-secondary-dark px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 text-center hover:bg-text-light hover:text-primary-green"
          onClick={closeMobileMenu}
        >
          Get Promotion Plan
        </Link>
      </aside>
    </>
  );
}
