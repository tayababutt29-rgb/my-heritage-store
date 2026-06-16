"use client";

import { motion } from "framer-motion";

export default function ArtFurniturePage() {
  const artImg = "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80";

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-8 mb-16">
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wider uppercase text-[#1C1B1A]">ART FURNITURE</h1>
          <p className="text-xs tracking-widest text-neutral-500 uppercase font-medium mt-2">Limited Edition Sculptural Objects</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest text-neutral-400 uppercase block font-bold">COLLECTION 2026</span>
              <h2 className="text-2xl font-serif font-bold tracking-widest text-[#1C1B1A]">FUNCTIONAL SCULPTURES</h2>
            </div>
            <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-normal tracking-wide">
              Where furniture transcends utility. Our Art Furniture line consists of raw, hand-carved monoliths and asymmetrical structures meant to act as centerpieces in modern architecture. Each single item is numbered, signed by the master artisan, and produced only once.
            </p>
          </motion.div>

          <div className="bg-neutral-300 border border-neutral-400 overflow-hidden w-full h-80 md:h-96 shadow-sm">
            <img src={artImg} alt="Luxury Abstract Armchair Art" className="w-full h-full object-cover contrast-115 brightness-95" />
          </div>
        </div>
      </div>
    </main>
  );
}