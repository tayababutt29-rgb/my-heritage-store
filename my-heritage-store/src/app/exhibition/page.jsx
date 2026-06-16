"use client";

import { motion } from "framer-motion";

export default function ExhibitionPage() {
  const exImg = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80";

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-8 mb-16">
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wider uppercase text-[#1C1B1A]">EXHIBITION</h1>
          <p className="text-xs tracking-widest text-neutral-500 uppercase font-medium mt-2">Spatial Installations & Curated Showcases</p>
        </div>

        {/* Hero Banner Showcase */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <div className="bg-neutral-400 border border-neutral-400 overflow-hidden w-full h-80 md:h-96 shadow-md">
            <img src={exImg} alt="Curated Gallery Exhibition" className="w-full h-full object-cover contrast-110 brightness-95" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
            <div className="space-y-2">
              <span className="text-[10px] tracking-widest text-neutral-400 uppercase block font-bold">CURRENT SHOWCASE</span>
              <h2 className="text-xl font-serif font-bold tracking-widest text-[#1C1B1A]">SILENT FORMS</h2>
              <p className="text-xs text-neutral-500">Lahore Heritage Gallery</p>
            </div>
            <div className="lg:col-span-2">
              <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-normal tracking-wide">
                "Silent Forms" explores the profound weight of solid wood furniture within void architectural spaces. By removing excess decoration, the raw organic textures of walnut and premium ash wood act as functional sculptures, initiating a conversation between space, heritage, and human scale.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}