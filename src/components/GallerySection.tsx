import React, { useState } from "react";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_DATA } from "../data";

export default function GallerySection() {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % GALLERY_DATA.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white relative">
      {/* Background low-opacity overlay - Subtle aesthetic real hotel overlay layout */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.10] bg-no-repeat bg-cover bg-center"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Title Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">Refined Jaipur Interior Aesthetics</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif text-dark uppercase mb-4">
            GALLERY
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto" />
          <p className="text-gray-500 font-bold max-w-xl mx-auto text-sm mt-3 uppercase tracking-wider">
            Sneak peek into our suites, lobby, dining environments, and luxury decor
          </p>
        </div>

        {/* Gallery Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_DATA.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveImageIndex(index)}
              className="group relative h-72 rounded-xl overflow-hidden shadow-md border border-gray-100 cursor-pointer transition-all duration-300 hover:shadow-2xl"
              id={`gallery-item-${index}`}
            >
              {/* Photo */}
              <img
                src={item.url}
                alt={item.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                loading="lazy"
              />

              {/* Hover screen tint overlay */}
              <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-4">
                <div className="bg-gold/90 text-dark p-3 rounded-full mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn className="w-5 h-5 text-dark" />
                </div>
                <h4 className="text-white text-base font-extrabold tracking-wider uppercase font-serif">
                  {item.label}
                </h4>
              </div>

            </div>
          ))}
        </div>

        {/* LIGHTBOX MODAL WITH FULL CONTROLS */}
        {activeImageIndex !== null && (
          <div
            onClick={() => setActiveImageIndex(null)}
            className="fixed inset-0 z-55 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in"
            id="lightbox-container"
          >
            {/* Top Bar with actions */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-4 z-60">
              <span className="text-white/70 font-mono text-xs uppercase tracking-widest font-bold">
                {activeImageIndex + 1} / {GALLERY_DATA.length}
              </span>
              <button
                onClick={() => setActiveImageIndex(null)}
                className="p-2 sm:p-3 bg-white/10 hover:bg-gold hover:text-dark text-white rounded-full transition-colors cursor-pointer"
                aria-label="Close Lightbox"
                id="btn-lightbox-close"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            {/* Navigation arrow controls - Desktop */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-6 p-3 sm:p-4 bg-white/5 hover:bg-gold hover:text-dark text-white rounded-full transition-colors hidden sm:block z-60 cursor-pointer"
              aria-label="Previous Photo"
              id="btn-lightbox-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Image Viewport wrapper */}
            <div className="relative max-w-4xl max-h-[75vh] sm:max-h-[80vh] w-full h-full flex items-center justify-center">
              <img
                src={GALLERY_DATA[activeImageIndex].url}
                alt={GALLERY_DATA[activeImageIndex].label}
                className="max-w-full max-h-full object-contain rounded-lg border border-white/20 select-none animate-scale-up"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-6 p-3 sm:p-4 bg-white/5 hover:bg-gold hover:text-dark text-white rounded-full transition-colors hidden sm:block z-60 cursor-pointer"
              aria-label="Next Photo"
              id="btn-lightbox-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Label Caption at bottom */}
            <div className="mt-4 text-center z-60 max-w-xl">
              <h3 className="text-gold font-serif text-lg sm:text-xl font-bold uppercase tracking-wider">
                {GALLERY_DATA[activeImageIndex].label}
              </h3>
              <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest mt-1">
                Calgon Hotel Luxury Property Spaces
              </p>
            </div>

            {/* Mobile swipe/click tap controls below image */}
            <div className="flex gap-4 sm:hidden mt-6 z-60">
              <button
                onClick={handlePrev}
                className="px-4 py-2 bg-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-md"
              >
                Prev
              </button>
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-md"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
