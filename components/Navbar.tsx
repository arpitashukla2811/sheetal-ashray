"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#18392B] border-b border-[#284b3a]">
      
      <div className="max-w-7xl mx-auto px-14 py-10 flex items-center justify-between">

        {/* Logo */}
        <div>
          <h1 className="text-[42px] tracking-[2px] font-semibold uppercase text-[#E6C7A8] leading-[1.4]">
            Sheetal Ashray 
          </h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-14">

          {/* Menu */}
          <div className="flex items-center gap-12 text-[#E6C7A8] text-[18px] font-medium tracking-wide">

            <Link
              href="/"
              className="hover:text-[#C6925C] transition duration-300"
            >
              Home
            </Link>

            <Link
              href="/"
              className="hover:text-[#C6925C] transition duration-300"
            >
              About
            </Link>

            <Link
              href="/"
              className="hover:text-[#C6925C] transition duration-300"
            >
              Services
            </Link>

            <Link
              href="/"
              className="hover:text-[#C6925C] transition duration-300"
            >
              Contact
            </Link>
          </div>

          {/* CTA */}
          <button className="bg-[#C6925C] text-[#18392B] h-[40px] px-5 rounded-full text-[13px] font-sans font-medium hover:bg-[#ddb282] transition duration-300">
  Let’s Talk
</button>

        </div>
      </div>
    </nav>
  );
}