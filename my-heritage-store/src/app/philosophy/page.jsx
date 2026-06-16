"use client";

import { motion } from "framer-motion";

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Large Typographic Header Section */}
        <div className="text-center mb-16 space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl lg:text-6xl font-serif font-light tracking-wide text-[#1C1B1A]"
          >
            Bridging the Past, to the Future
          </motion.h1>
          {/* 🛠️ FIXED `h-[1px]`: Replaced with standard inline style for absolute stability */}
          <div style={{ height: "1px" }} className="w-16 bg-neutral-400 mx-auto mt-4"></div>
        </div>

        {/* Philosophy Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-12">
          
          {/* Left Column: Context Editorial Copy */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-2">
              <span className="text-xs font-sans tracking-widest text-neutral-500 uppercase block">
                Tradition Reinterpreted
              </span>
              <h2 className="text-xl md:text-2xl font-serif font-normal tracking-wide text-[#1C1B1A]">
                The Synthesis of Heritage and Modernity
              </h2>
            </div>
            
            <div className="space-y-6 text-sm md:text-base text-neutral-700 font-light leading-relaxed tracking-wide">
              <p>
                Eastern Edition pursues the profound values and vision of traditional culture, 
                translating ancestral craftsmanship into contemporary design solutions for modern spaces.
              </p>
              <p>
                Utilizing natural elements like raw premium timbers, seasoned textures, and hand-woven fabrics, 
                every single piece reflects the architectural stillness and emotional depth of ancestral heritage.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Premium Borderless Multi-Image Framework */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7 grid grid-cols-12 gap-4 relative"
          >
            {/* Main Primary Image - Heritage Minimal Living Space */}
            {/* 🛠️ FIXED `aspect-[3/4]`: Handled via fluid responsive padding-bottom trick & inline properties */}
            <div className="col-span-8 overflow-hidden shadow-sm bg-neutral-300/20 relative" style={{ aspectRatio: "3/4" }}>
              <img 
                src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80" 
                alt="Eastern Heritage Architecture" 
                className="w-full h-full object-cover filter contrast-[1.02] hover:scale-101 transition-transform duration-700"
              />
            </div>

            {/* Overlapping Secondary Image - Editorial Reading & Craft Aesthetics */}
            {/* 🛠️ FIXED `aspect-[3/4]`: Handled via standard inline style layout */}
            <div className="col-span-4 overflow-hidden shadow-md bg-neutral-300/20 mt-12 self-end relative" style={{ aspectRatio: "3/4" }}>
              <img 
                src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80" 
                alt="Craft Editorial Details" 
                className="w-full h-full object-cover filter grayscale opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </motion.div>

        </div>

      </div>

      {/* Subtle Bottom Accent Layout Indicator */}
      <div className="absolute bottom-6 left-6 md:left-12 lg:left-20 text-[10px] tracking-widest text-neutral-400 uppercase font-sans">
        01 / Architectural Digest
      </div>
    </main>
  );
}