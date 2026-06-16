"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#F0EDE6]/90 backdrop-blur-md border-b border-neutral-200 text-[#2C2A29]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 h-24 flex items-center justify-between">
        
        {/* ─── BRAND LOGO ─── */}
        <div className="text-xl md:text-2xl font-serif font-bold tracking-[0.25em]">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            EASTERN EDITION
          </Link>
        </div>

        {/* ─── NAVIGATION LINKS ─── */}
        <div className="flex items-center space-x-6 lg:space-x-10 text-xs tracking-[0.2em] font-medium uppercase">
          
          <Link href="/products" className="hover:text-neutral-500 transition-colors">
            Products
          </Link>

          {/* 🏆 FIXED: No more dropdown loops, clean single link */}
          <Link href="/philosophy" className="hover:text-neutral-500 transition-colors">
            Philosophy
          </Link>

          <Link href="/bespoke" className="hover:text-neutral-500 transition-colors">
            Bespoke
          </Link>

          <Link href="/store" className="hover:text-neutral-500 transition-colors">
            Store
          </Link>

          <Link href="/contact" className="hover:text-neutral-500 transition-colors">
            Contact
          </Link>

          {/* ─── PROFESSIONAL CLIENT LOGIN ─── */}
          <Link 
            href="/login" 
            className="border border-[#2C2A29] px-4 py-2 hover:bg-[#2C2A29] hover:text-[#F0EDE6] transition-all duration-300 font-semibold tracking-widest"
          >
            Login
          </Link>

        </div>
      </div>
    </nav>
  );
}