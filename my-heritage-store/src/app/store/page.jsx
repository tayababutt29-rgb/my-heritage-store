"use client";

import { motion } from "framer-motion";

export default function StorePage() {
  // 7 Different Premium Luxury Interior Images
  const lahoreMain = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80";
  const lahoreSide1 = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80";
  const lahoreSide2 = "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80";

  const karachiMain = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80";
  const karachiSide1 = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80";

  const islamabadMain = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80";
  const islamabadSide1 = "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80";

  // Framer Motion Global Scroll Variant Settings
  const fadeInUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  // Safe 3D Hover & Scale Classes without custom brackets
  const luxury3DImageClass = "w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700 ease-out transform hover:scale-105 cursor-pointer";

  return (
    <main 
      className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-20 px-6 md:px-12 overflow-x-hidden" 
      style={{ perspective: '1000px' }}
    >
      
      {/* Top Heading with Fade In */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="border-b border-neutral-400 pb-8 mb-16"
      >
        <h1 className="text-2xl md:text-4xl font-serif font-light tracking-widest uppercase text-[#1C1B1A]">
          OUR STORES
        </h1>
      </motion.div>

      {/* Stacked Long-Flow Studio Rows */}
      <div className="space-y-32 max-w-7xl mx-auto">
        
        {/* 1️⃣ LAHORE FLAGSHIP STUDIO SECTION */}
        <motion.div 
          variants={fadeInUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="border-b border-neutral-300 pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Description */}
            <div className="space-y-4 lg:pr-8">
              <span className="text-[10px] tracking-[0.3em] text-neutral-500 block">PUNJAB REGION</span>
              <h2 className="text-xl tracking-widest uppercase font-semibold text-[#1C1B1A]">LAHORE FLAGSHIP STUDIO</h2>
              <p className="text-xs text-neutral-600 tracking-wider font-medium">Gulberg III, Kasuri Road</p>
              <p className="text-xs text-neutral-600 tracking-wider pt-4 font-normal leading-relaxed">
                Open Daily: 11:00 AM - 09:00 PM <br /><br />
                Experience our curated heritage layouts blending traditional craft with modern structures. This spatial gallery features extended architectural viewports and curated material showcases.
              </p>
            </div>

            {/* Images Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-neutral-300 border border-neutral-400 overflow-hidden shadow-sm" style={{ aspectRatio: '4/3' }}>
                <img src={lahoreMain} alt="Lahore Main" className={luxury3DImageClass} />
              </div>
              <div className="flex flex-col gap-4">
                <div className="bg-neutral-300 border border-neutral-400 overflow-hidden flex-1 shadow-sm" style={{ aspectRatio: '1/1' }}>
                  <img src={lahoreSide1} alt="Lahore Detail 1" className={luxury3DImageClass} />
                </div>
                <div className="bg-neutral-300 border border-neutral-400 overflow-hidden flex-1 shadow-sm" style={{ aspectRatio: '1/1' }}>
                  <img src={lahoreSide2} alt="Lahore Detail 2" className={luxury3DImageClass} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2️⃣ KARACHI ATELIER SECTION */}
        <motion.div 
          variants={fadeInUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="border-b border-neutral-300 pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Description */}
            <div className="space-y-4 lg:pr-8">
              <span className="text-[10px] tracking-[0.3em] text-neutral-500 block">SINDH COASTAL</span>
              <h2 className="text-xl tracking-widest uppercase font-semibold text-[#1C1B1A]">KARACHI ATELIER</h2>
              <p className="text-xs text-neutral-600 tracking-wider font-medium">DHA Phase 6, Bukhari Commercial</p>
              <p className="text-xs text-neutral-600 tracking-wider pt-4 font-normal leading-relaxed">
                By Appointment Only <br /><br />
                A premium coastal space balancing raw textures with premium bespoke woodwork. Tailored exclusively for residential consultations and premium layout configurations.
              </p>
            </div>

            {/* Images Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-neutral-300 border border-neutral-400 overflow-hidden shadow-sm" style={{ aspectRatio: '4/3' }}>
                <img src={karachiMain} alt="Karachi Main" className={luxury3DImageClass} />
              </div>
              <div className="flex flex-col justify-center">
                <div className="bg-neutral-300 border border-neutral-400 overflow-hidden w-full shadow-sm" style={{ aspectRatio: '1/1' }}>
                  <img src={karachiSide1} alt="Karachi Detail" className={luxury3DImageClass} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3️⃣ ISLAMABAD SHOWROOM SECTION */}
        <motion.div 
          variants={fadeInUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="pb-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Description */}
            <div className="space-y-4 lg:pr-8">
              <span className="text-[10px] tracking-[0.3em] text-neutral-500 block">CAPITAL TERRITORY</span>
              <h2 className="text-xl tracking-widest uppercase font-semibold text-[#1C1B1A]">ISLAMABAD SHOWROOM</h2>
              <p className="text-xs text-neutral-600 tracking-wider font-medium">Sector F-7 Markaz, Main Boulevard</p>
              <p className="text-xs text-neutral-600 tracking-wider pt-4 font-normal leading-relaxed">
                Open Wed - Sun: 12:00 PM - 08:00 PM <br /><br />
                An organic spatial gallery looking over the Margalla hills perspective. Reflecting architectural stillness engineered using premium traditional frameworks.
              </p>
            </div>

            {/* Images Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-neutral-300 border border-neutral-400 overflow-hidden shadow-sm" style={{ aspectRatio: '4/3' }}>
                <img src={islamabadMain} alt="Islamabad Main" className={luxury3DImageClass} />
              </div>
              <div className="flex flex-col justify-center">
                <div className="bg-neutral-300 border border-neutral-400 overflow-hidden w-full shadow-sm" style={{ aspectRatio: '1/1' }}>
                  <img src={islamabadSide1} alt="Islamabad Detail" className={luxury3DImageClass} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}