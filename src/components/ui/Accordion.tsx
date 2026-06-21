"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function Accordion({
  title,
  children,
  defaultOpen = false,
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b border-primary-green/10 w-full">
      <button
        className="flex justify-between items-center py-6 px-2 bg-transparent border-none w-full text-left cursor-pointer group outline-none"
        onClick={toggleAccordion}
        aria-expanded={isOpen}
      >
        <span className="font-sans text-lg font-semibold text-primary-green transition-colors duration-200 group-hover:text-accent-gold">
          {title}
        </span>
        <ChevronDown
          size={18}
          className={`text-primary-green transition-transform duration-300 group-hover:text-accent-gold ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[1000px] ease-in-out" : "max-h-0 ease-in-out"
        }`}
      >
        <div className="pb-6 px-2 text-[0.95rem] text-text-muted leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
