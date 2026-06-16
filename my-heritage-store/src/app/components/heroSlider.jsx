'use client';
import { useState, useEffect } from 'react';

const sliderImages = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1800",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1800",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1800",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1800",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1800",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1800"
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-black">
      {sliderImages.map((imgUrl, index) => (
        <div
          key={index}
          className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-90 visible' : 'opacity-0 invisible'
          }`}
        >
          <img
            src={imgUrl}
            alt={`Slide ${index + 1}`}
            className="w-full h-full object-cover brightness-[0.85]"
          />
        </div>
      ))}

      <div className="relative z-10 mt-12">
        <button className="px-8 py-3 border border-white text-white text-[11px] tracking-[0.25em] uppercase bg-black/20 backdrop-blur-[2px] hover:bg-white hover:text-black transition-all duration-500">
          Discover the Collection Story
        </button>
      </div>

      <div className="absolute bottom-10 left-12 right-12 z-10 flex justify-between items-center text-white max-w-7xl mx-auto w-[calc(100%-6rem)]">
        <button onClick={() => setCurrent(current === 0 ? sliderImages.length - 1 : current - 1)} className="hover:opacity-50 transition text-xl font-light">←</button>
        <span className="text-xs tracking-[0.3em] font-medium">{current + 1} / {sliderImages.length}</span>
        <button onClick={() => setCurrent(current === sliderImages.length - 1 ? 0 : current + 1)} className="hover:opacity-50 transition text-xl font-light">→</button>
      </div>
    </section>
  );
}