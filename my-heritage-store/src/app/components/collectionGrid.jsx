export default function CollectionGrid() {
  return (
    <section className="bg-[#EAE6DD] py-16 px-6 md:px-12 border-b border-neutral-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="max-w-xl">
          <h2 className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 mb-2">SHOP OUR COLLECTIONS</h2>
          <p className="text-base md:text-lg italic font-serif font-light text-neutral-700 leading-relaxed">
            "The importance of heritage, locality, and sustainability is the grounding vision for Eastern Edition."
          </p>
        </div>
        <div className="flex flex-wrap gap-6 mt-6 md:mt-0 text-[11px] tracking-widest uppercase font-medium text-neutral-600">
          <a href="#" className="hover:text-black border-b border-transparent hover:border-black pb-1 transition">Table</a>
          <a href="#" className="hover:text-black border-b border-transparent hover:border-black pb-1 transition">Chair</a>
          <a href="#" className="hover:text-black border-b border-transparent hover:border-black pb-1 transition">Sofa</a>
          <a href="#" className="hover:text-black border-b border-transparent hover:border-black pb-1 transition">Bed</a>
        </div>
      </div>
    </section>
  );
}