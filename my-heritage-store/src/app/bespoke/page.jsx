"use client";

import { motion } from "framer-motion";

export default function BespokePage() {
  // Premium Unique Images for the whole layout
  const mainBannerImg = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80";
  const stylingImg = "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80";
  const customImg = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80";
  const deliveryImg = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80";

  // Shared slow fade animation configuration
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 1, 0.5, 1] } }
  };

  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#2C2A29] pt-32 pb-20 overflow-x-hidden">
      
      {/* ─── NEW: LARGE IMAGE HEADER (Top portion of image_74d6c3.jpg) ─── */}
      <section 
        className="w-full relative overflow-hidden bg-neutral-300" 
        style={{ minHeight: "450px", height: "60vh" }}
      >
        <img 
          src={mainBannerImg} 
          alt="Bespoke Luxury Craftsmanship Banner" 
          className="w-full h-full object-cover grayscale contrast-125 brightness-95"
        />
        {/* Subtle Luxury Dark Overlay */}
        <div className="absolute inset-0 bg-black/5"></div>
      </section>

      {/* ─── SECTION 1: BESPOKE SOLUTION BANNER (Middle portion of image_74d6c3.jpg) ─── */}
      <section className="bg-[#EAE6DF] border-b border-neutral-300 py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          {/* Left Contents (Heading + Pakistani Styled Luxury Text) */}
          <div className="lg:col-span-2 space-y-6">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold tracking-wider text-[#1C1B1A]"
            >
              BESPOKE SOLUTION
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-xs md:text-sm text-[#2C2A29] font-normal leading-relaxed tracking-wide max-w-3xl"
            >
              Our premium design house offers highly customized furniture consulting services tailored exclusively to premium spaces across Pakistan, including private luxury residences in Gulberg & DHA, corporate boardrooms, elite galleries, and high-end restaurants. Through dedicated consultations, we seamlessly integrate your spatial vision with our heritage craftsmanship, ensuring top-tier product quality through our premium in-house production and delivery ecosystem.
            </motion.p>
          </div>

          {/* Right Content (Sleek Consult Button) */}
          <div className="flex lg:justify-end">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-64 bg-black text-white py-4 px-8 text-xs md:text-sm tracking-widest uppercase font-medium transition-colors hover:bg-neutral-800 shadow-md"
            >
              Consult
            </motion.button>
          </div>

        </div>
      </section>

      {/* ─── SECTION 2: THE EDITORIAL GALLERY GRID (Unique Process Flow) ─── */}
      <section className="py-32 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto space-y-40">
          
          {/* STEP 01: STYLING (Magazine Split Layout) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5 space-y-6 relative z-10">
              <span 
                className="text-6xl md:text-8xl font-serif font-light text-neutral-300 block select-none"
                style={{ marginBottom: "-20px" }}
              >
                01
              </span>
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-widest text-[#1C1B1A]">STYLING</h2>
                <p className="text-xs tracking-widest text-neutral-500 uppercase font-medium">Space Styling Service</p>
              </div>
              <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-normal tracking-wide pt-2">
                By consulting with our professional designers, we offer customization services tailored to the concept and function of the space, as well as the arrangement of existing furniture, to create a more complete space. Additionally, we provide 3D styling previews to allow you to visualize furniture placement in advance, helping with your purchase decisions.
              </p>
            </div>
            
            <div className="lg:col-span-7 bg-neutral-300 border border-neutral-400 p-4 md:p-8 shadow-sm">
              <div className="overflow-hidden bg-neutral-200 relative w-full h-64 md:h-96">
                <img 
                  src={stylingImg} 
                  alt="Space Styling Preview" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-out"
                />
              </div>
            </div>
          </motion.div>

          {/* STEP 02: CUSTOMIZING (Inverted Creative Focus) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div 
              className="lg:col-span-6 order-2 lg:order-1 bg-neutral-400 border border-neutral-400 overflow-hidden w-full h-80 shadow-md"
              style={{ minHeight: "400px" }}
            >
              <img 
                src={customImg} 
                alt="1:1 Customization Material Panel" 
                className="w-full h-full object-cover contrast-125 hover:scale-105 transition-all duration-1000 ease-out"
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 lg:pl-12 space-y-6">
              <span 
                className="text-6xl md:text-8xl font-serif font-light text-neutral-300 block select-none"
                style={{ marginBottom: "-20px" }}
              >
                02
              </span>
              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-widest text-[#1C1B1A]">CUSTOMIZING</h2>
                <p className="text-xs tracking-widest text-neutral-500 uppercase font-medium">1:1 Customization Services</p>
              </div>
              <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-normal tracking-wide pt-2">
                We provide a 1:1 customization service to create a more complete space by tailoring standardized furniture to suit the space and its usage. Once the design is confirmed, the production phase begins, and the assigned designer will provide meticulous aftercare from production to installation.
              </p>
            </div>
          </motion.div>

          {/* STEP 03: DELIVERY & SUPPORT (Asymmetric Minimalist Column) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-5xl mx-auto border-t border-neutral-300 pt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start"
          >
            <div className="space-y-3">
              <span className="text-4xl font-serif font-light text-neutral-400 block select-none">03</span>
              <h2 className="text-xl md:text-2xl font-serif font-bold tracking-widest text-[#1C1B1A]">DELIVERY & SUPPORT</h2>
              <p className="text-[10px] tracking-widest text-neutral-500 uppercase font-medium">Product Delivery Ecosystem</p>
            </div>

            <div className="lg:col-span-1 pt-2">
              <p className="text-xs md:text-sm text-neutral-600 leading-relaxed font-normal tracking-wide">
                Eastern Edition manufactures its products in its own factory, and instead of using third-party delivery services, our own delivery staff personally transport and provide installation services on-site. Even after installation, our logistics team handles ongoing support seamlessly.
              </p>
            </div>

            <div 
              className="bg-neutral-300 border border-neutral-400 overflow-hidden w-full h-80 shadow-sm"
              style={{ minHeight: "350px" }}
            >
              <img 
                src={deliveryImg} 
                alt="Safe Delivery and In-House Logistic Installation" 
                className="w-full h-full object-cover grayscale brightness-95 contrast-110 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>
      </section>

    </main>
  );
}