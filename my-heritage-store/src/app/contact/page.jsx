export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F0EDE6] text-[#1C1B1A] pt-32 pb-20 px-6 md:px-12">
      {/* Top Heading - Made bold and clean charcoal */}
      <div className="border-b border-neutral-400 pb-8 mb-12">
        <h1 className="text-3xl md:text-5xl font-serif font-medium tracking-widest text-[#1C1B1A] uppercase">
          CONTACT DIRECTORY
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
        {/* Left Side: Info Directory (Darker Text Colors) */}
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-[11px] tracking-[0.3em] font-bold text-[#1C1B1A] block">GENERAL INQUIRIES</span>
            <p className="text-sm tracking-widest font-medium text-neutral-800">T. +82 (0)70 8129 1111</p>
            <p className="text-sm tracking-widest font-medium text-neutral-800">E. info@eastern-edition.com</p>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] tracking-[0.3em] font-bold text-[#1C1B1A] block">PRESS & EDITORIAL</span>
            <p className="text-sm tracking-widest font-medium text-neutral-800">E. press@eastern-edition.com</p>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] tracking-[0.3em] font-bold text-[#1C1B1A] block">HEADQUARTERS OFFICE</span>
            <p className="text-sm tracking-wider font-medium text-neutral-800 leading-relaxed">
              17, Eonju-ro 133-gil, Gangnam-gu, Seoul, <br /> Republic of Pakistan
            </p>
          </div>
        </div>

        {/* Right Side: Luxury Form Input System (Dark Borders & Text) */}
        <div className="space-y-6 border-t lg:border-t-0 lg:border-l border-neutral-400 pt-12 lg:pt-0 lg:pl-16">
          <span className="text-[11px] tracking-[0.3em] font-bold text-[#1C1B1A] block">SUBMIT AN INQUIRY</span>
          
          <div className="space-y-6">
            <input 
              type="text" 
              placeholder="YOUR NAME" 
              className="w-full bg-transparent border-b border-neutral-800 py-3 text-xs tracking-widest text-[#1C1B1A] placeholder-neutral-500 focus:outline-none focus:border-black uppercase font-medium" 
            />
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="w-full bg-transparent border-b border-neutral-800 py-3 text-xs tracking-widest text-[#1C1B1A] placeholder-neutral-500 focus:outline-none focus:border-black uppercase font-medium" 
            />
            <textarea 
              rows={4} 
              placeholder="YOUR MESSAGE" 
              className="w-full bg-transparent border-b border-neutral-800 py-3 text-xs tracking-widest text-[#1C1B1A] placeholder-neutral-500 focus:outline-none focus:border-black uppercase font-medium resize-none"
            ></textarea>
          </div>

          <button className="w-full bg-[#1C1B1A] text-white text-[11px] tracking-[0.3em] uppercase py-4 font-semibold hover:bg-black transition mt-4">
            SEND INQUIRY
          </button>
        </div>
      </div>
    </main>
  );
}