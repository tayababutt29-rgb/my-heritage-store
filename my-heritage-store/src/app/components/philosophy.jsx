export default function Philosophy() {
  return (
    <div className="bg-[#E5E1D7]">
      <section className="py-28 px-6 text-center border-t border-b border-neutral-300">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif font-light tracking-wide italic">
            # Bridging the Past, to the Future
          </h2>
          <p className="text-xs tracking-[0.15em] text-neutral-500 uppercase max-w-lg mx-auto leading-relaxed">
            Discover the profound values and vision Eastern Edition pursues in relation to traditional Korean culture.
          </p>
          <div className="pt-4">
            <a href="#" className="text-xs uppercase tracking-[0.25em] border-b border-neutral-800 pb-1 hover:opacity-60 transition font-medium">
              Learn Our Philosophy
            </a>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 border-b border-neutral-300">
        {/* 🌟 FIXED: Changed 'min-h-[340px]' to standard Tailwind 'min-h-80' (320px) or 'min-h-96' */}
        <div className="p-12 md:p-20 flex flex-col justify-between border-b md:border-b-0 md:border-r border-neutral-300 min-h-80">
          <div>
            <h2 className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-6">ARCHIVES</h2>
            <p className="text-xs tracking-[0.15em] text-neutral-600 leading-relaxed max-w-md">
              Discover the various activities and achievements of Eastern Edition, where natural materials blend with traditional aesthetics.
            </p>
          </div>
          <div className="mt-8">
            <a href="#" className="text-[11px] tracking-widest uppercase border-b border-neutral-800 pb-1 hover:opacity-60 transition font-medium">Learn more</a>
          </div>
        </div>

        {/* 🌟 FIXED: Changed 'min-h-[340px]' to standard 'min-h-80' */}
        <div className="p-12 md:p-20 flex flex-col justify-between min-h-80">
          <div>
            <h2 className="text-xs tracking-[0.3em] uppercase text-neutral-400 mb-6">BESPOKE</h2>
            <p className="text-xs tracking-[0.15em] text-neutral-600 leading-relaxed max-w-md">
              Eastern Edition offers customized furniture consulting services tailored to a variety of spaces, including private residences, galleries, and hotels.
            </p>
          </div>
          <div className="mt-8">
            <a href="#" className="text-[11px] tracking-widest uppercase border-b border-neutral-800 pb-1 hover:opacity-60 transition font-medium">Learn more</a>
          </div>
        </div>
      </section>
    </div>
  );
}