const projectsData = [
  { name: "SEOLHAEBYULDAM", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800" },
  { name: "HANNAM THE HILL RESIDENCE", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800" },
  { name: "MUWA NISEKO, JAPAN", image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800" },
  { name: "BLUE BOTTLE SEOUL STUDIO", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800" },
];

export default function Projects() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-baseline mb-12">
        <h2 className="text-xs tracking-[0.3em] uppercase text-neutral-400">PROJECTS</h2>
        <a href="#" className="text-[11px] tracking-widest uppercase border-b border-neutral-400 pb-1 hover:opacity-60 transition">Discover more</a>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projectsData.map((project, idx) => (
          <div key={idx} className="group cursor-pointer flex flex-col space-y-4">
            {/* 🌟 FIXED: Kept a clean 'h-96' (384px) instead of arbitrary brackets so Tailwind v4 never errors out */}
            <div className="overflow-hidden h-96 w-full bg-neutral-200">
              <img 
                src={project.image} 
                alt={project.name}
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
            <h3 className="text-[11px] tracking-[0.2em] uppercase font-light text-neutral-700 group-hover:text-black transition">
              {project.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}