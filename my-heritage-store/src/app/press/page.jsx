"use client";

import { motion } from "framer-motion";

export default function PressPage() {
  // 🏆 FIXED: Replaced business books with premium architectural studio & gallery mockups
  const pressImg1 = "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"; // Luxury interior design layout
  const pressImg2 = "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"; // Editorial architecture magazine spread vibe

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="border-b border-neutral-300 pb-8 mb-16">
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wider uppercase text-[#1C1B1A]">PRESS</h1>
          <p className="text-xs tracking-widest text-neutral-500 uppercase font-medium mt-2">Eastern Edition in Curated Media</p>
        </div>

        {/* Editorial Magazine Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          {/* Feature 01: Architectural Digest Layout */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-neutral-300 border border-neutral-400 overflow-hidden w-full h-96 shadow-sm">
              <img 
                src={pressImg1} 
                alt="Architectural Digest Interior Space Feature" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out" 
              />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest text-neutral-500 uppercase block font-bold">01 / ARCHITECTURAL DIGEST</span>
              <h2 className="text-xl font-serif font-bold tracking-wide text-[#1C1B1A]">The Synthesis of Heritage and Modernity</h2>
              <p className="text-xs md:text-sm text-neutral-600 leading-relaxed pt-2">
                A comprehensive feature highlighting our spatial philosophy. The editorial layout showcases how traditional Pakistani wood carving techniques elegantly harmonize with sleek, minimalist interior framing.
              </p>
            </div>
          </motion.div>

          {/* Feature 02: Vogue Living / Luxury Layout */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 md:pt-20"
          >
            <div className="bg-neutral-300 border border-neutral-400 overflow-hidden w-full h-96 shadow-sm">
              <img 
                src={pressImg2} 
                alt="Editorial Design Showcase Spread" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out" 
              />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest text-neutral-500 uppercase block font-bold">02 / LUXURY LIVING INT.</span>
              <h2 className="text-xl font-serif font-bold tracking-wide text-[#1C1B1A]">Crafting Timeless Spatial Attachments</h2>
              <p className="text-xs md:text-sm text-neutral-600 leading-relaxed pt-2">
                Celebrated for our absolute dedication to timber preservation and ancestral craftsmanship, Eastern Edition's bespoke studio forms were reviewed as functional sculptures for high-end modern estates.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}