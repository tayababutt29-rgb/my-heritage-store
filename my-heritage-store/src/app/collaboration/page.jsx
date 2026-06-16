"use client";

import { motion } from "framer-motion";

export default function CollaborationPage() {
  const colImg = "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80";

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-20 px-6 md:px-12 lg:px-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="border-b border-neutral-300 pb-8 mb-16">
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-wider uppercase text-[#1C1B1A]">COLLABORATION</h1>
          <p className="text-xs tracking-widest text-neutral-500 uppercase font-medium mt-2">Design Houses & Interdisciplinary Projects</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-neutral-300 border border-neutral-400 overflow-hidden w-full h-80 md:h-96 shadow-sm"
          >
            <img src={colImg} alt="Artist Collaboration Workshop" className="w-full h-full object-cover grayscale brightness-90" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-xs tracking-widest text-neutral-500 uppercase font-medium">Eastern Edition × Studio Craft</span>
            <h2 className="text-2xl font-serif font-bold tracking-wide text-[#1C1B1A]">The Architect Collection</h2>
            <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-normal tracking-wide">
              We frequently partner with premier local and international architects to compose limited-run spatial items. Our production studio works directly with structural visionaries to execute custom details that push the traditional boundaries of joinery and textile applications.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
}