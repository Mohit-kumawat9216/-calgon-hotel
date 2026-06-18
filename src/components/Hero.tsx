import { ArrowRight, MapPin } from "lucide-react";
import { HOTEL_INFO } from "../data";

interface HeroProps {
  onScrollToBooking: () => void;
}

export default function Hero({ onScrollToBooking }: HeroProps) {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Hero Image Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={HOTEL_INFO.exteriorImage}
          alt="CALGON HOTEL Exterior"
          className="w-full h-full object-cover object-center scale-102 hover:scale-100 transition-transform duration-10000"
          id="hero-bg-image"
        />
        {/* Shaded elegant black overlay to keep high contrast text easily readable */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white flex flex-col items-center">
        {/* Subtle Luxury Category Intro */}
        <div className="flex items-center gap-2 mb-4 bg-gold/20 backdrop-blur-xs px-4 py-1.5 rounded-full border border-gold/45 text-gold text-xs font-bold tracking-widest uppercase animate-fade-in">
          <MapPin className="w-3.5 h-3.5" />
          <span>New Aatish Market, Jaipur</span>
        </div>

        {/* Display title with "Playfair Display" (bold 800) */}
        <h1
          className="text-4xl sm:text-6xl md:text-8xl font-black font-serif tracking-widest select-none leading-none mb-6 text-white drop-shadow-md"
          id="hero-hotel-title"
        >
          <span className="block text-dark-800">CALGON</span>
          <span className="block mt-2 text-gold">HOTEL</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-base sm:text-xl font-bold tracking-wide text-gray-200 mb-10 max-w-2xl font-sans"
          id="hero-tagline"
        >
          {HOTEL_INFO.tagline}
        </p>

        {/* CTA Button Action */}
        <button
          onClick={onScrollToBooking}
          className="flex items-center gap-3 bg-gold hover:bg-gold-hover text-black px-10 py-5 rounded-md font-bold text-base tracking-widest uppercase shadow-xl transition-all duration-300 hover:scale-105 active:scale-98 cursor-pointer focus:outline-none focus:ring-4 focus:ring-gold/50"
          id="hero-cta-button"
        >
          <span>Book Now</span>
          <ArrowRight className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Feature highlight bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16 max-w-4xl w-full border-t border-white/20 pt-8 text-left">
          <div className="border-l-2 border-gold pl-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold text-white/50">Location</h3>
            <p className="text-sm font-bold text-white mt-1">Jaipur, India</p>
          </div>
          <div className="border-l-2 border-gold pl-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold text-white/50">Room Options</h3>
            <p className="text-sm font-bold text-white mt-1">1, 2 & 3 BHK</p>
          </div>
          <div className="border-l-2 border-gold pl-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold text-white/50">Rates From</h3>
            <p className="text-sm font-bold text-white mt-1">₹1,999 / Night</p>
          </div>
          <div className="border-l-2 border-gold pl-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold text-white/50">Services</h3>
            <p className="text-sm font-bold text-white mt-1">24/7 Concierge</p>
          </div>
        </div>
      </div>
    </section>
  );
}
