"use client";

import { motion } from "framer-motion";

export default function ProductsPage() {
  // 🏆 REAL-LIFE ENVIRONMENT STUDIO IMAGES (As per image_67a0bf.jpg)
  const productsList = [
    { id: 1, name: "Table", img: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Chair", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Sofa", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Bed", img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Lounge", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Dining", img: "https://images.unsplash.com/photo-1617806118233-18e1db207fa6?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Chinioti Craft", img: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Trace by EEF", img: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80" }
  ];

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-24 px-6 md:px-12 lg:px-20 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Branding Panel */}
        <div className="pb-8 mb-10 space-y-2">
          <h1 className="text-xl md:text-2xl font-sans font-semibold tracking-wider text-[#1C1B1A] uppercase">
            SHOP OUR COLLECTIONS
          </h1>
          <p className="text-xs md:text-sm text-neutral-700 tracking-wide font-light max-w-4xl">
            The importance of heritage, locality, and sustainability is the grounding vision for Eastern Edition.
          </p>
        </div>

        {/* Curation Grid View */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {productsList.map((product) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: product.id * 0.05 }}
              className="bg-[#D9D9D9] p-6 flex flex-col justify-between relative group cursor-pointer transition-all duration-300 border border-neutral-300/40"
              style={{ height: "460px" }} // Slightly increased height for vertical frames
            >
              {/* 🖼️ MATCHED DESIGN: Full-frame Image wrapper instead of object contain */}
              <div className="w-full h-[78%] overflow-hidden bg-neutral-200 border border-neutral-300/20 shadow-sm">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Exact Corner Damped Description Labels */}
              <div className="w-full text-left pt-3">
                <span className="text-xs md:text-sm font-sans text-neutral-700 tracking-wide block">
                  {product.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Right Floating Utility Navigation Arrows */}
      <div className="fixed bottom-8 right-8 flex flex-col space-y-2 z-40">
        <button className="bg-neutral-600/80 hover:bg-neutral-700 text-white p-3 rounded-full shadow-md transition-colors focus:outline-none">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/>
          </svg>
        </button>
        <button className="bg-neutral-600/80 hover:bg-neutral-700 text-white p-3 rounded-full shadow-md transition-colors focus:outline-none">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"/>
          </svg>
        </button>
      </div>
    </main>
  );
}