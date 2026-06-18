import { Mail, Phone, MapPin, ExternalLink, ShieldAlert } from "lucide-react";
import { HOTEL_INFO } from "../data";

interface FooterProps {
  onAdminClick: () => void;
  onNavigateHome: () => void;
}

export default function Footer({ onAdminClick, onNavigateHome }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative text-white border-t-4 border-gold z-10">
      {/* Background Exterior Image with Shade Tint overlay (Requirement: "CALGON HOTEL name displayed over a background image of hotel exterior") */}
      <div className="absolute inset-0 z-0">
        <img
          src={HOTEL_INFO.exteriorImage}
          alt="CALGON HOTEL Exterior backdrop"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/92" /> {/* Thick, beautiful high-contrast dark overlay */}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Brand block (Left) */}
          <div className="space-y-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-3 select-none cursor-pointer focus:outline-none group text-left"
              id="footer-logo"
            >
              {/* Refined Royal Golden Emblem Badge */}
              <div className="relative flex-shrink-0 flex items-center justify-center w-11 h-11 bg-gradient-to-br from-gold via-gold-hover to-[#9E7C1C] rounded-lg shadow-md border border-[#9E7C1C]/40 group-hover:rotate-6 transition-all duration-300">
                <span className="text-white font-serif font-black text-2xl tracking-normal drop-shadow-sm select-none">
                  C
                </span>
                <div className="absolute inset-0.5 border border-white/20 rounded-md pointer-events-none" />
              </div>

              {/* Text Layout */}
              <div className="flex flex-col">
                <span className="font-serif font-black text-xl sm:text-2xl tracking-[0.16em] text-gold leading-none transition-colors duration-300">
                  CALGON
                </span>
                <span className="font-sans font-extrabold text-[9px] sm:text-[10px] tracking-[0.3em] text-gray-400 uppercase leading-none mt-1 group-hover:text-gold transition-colors">
                  HOTEL & RESIDENCY
                </span>
              </div>
            </button>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider leading-relaxed pr-6">
              A premium luxury destination located perfectly inside Jaipur's core commercial Aatish district. Complying with high hospitality guidelines since inception.
            </p>
          </div>

          {/* Quick Contact & Info (Center) */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gold uppercase tracking-widest border-l-2 border-gold pl-3">
              CONTACT DIRECTIONS
            </h4>
            <div className="space-y-3 text-xs font-bold text-gray-300 uppercase tracking-wide">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>
                  New Aatish Market, Jaipur, Rajasthan, India
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`tel:${HOTEL_INFO.mainPhone.replace(/\s+/g, "")}`} className="hover:text-gold transition-colors">
                  {HOTEL_INFO.mainPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-gold transition-colors lowercase">
                  {HOTEL_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Map Link / Jaipur tourism (Right) */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gold uppercase tracking-widest border-l-2 border-gold pl-3">
              Pink City Tourism
            </h4>
            <p className="text-gray-400 text-xs font-bold uppercase leading-relaxed">
              We guide sightseeing trips, heritage forts tour booking, and dynamic travels on request. Contact the standard office desk.
            </p>
            <a
              href="https://maps.google.com/?q=New+Aatish+Market+Jaipur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:underline uppercase tracking-widest mt-1"
              id="btn-footer-maps"
            >
              <span>View Location on Map</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category specific direct contact numbers on top of the background exterior image */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <h4 className="text-center text-xs font-black tracking-[0.25em] text-gold uppercase mb-6 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
            <span>DIRECT ROOM BOOKINGS RECEPTION HOTLINES</span>
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-gold/25 hover:border-gold transition-all duration-300 text-center hover:scale-102">
              <span className="text-[10px] font-black text-gold tracking-widest uppercase block mb-1">
                1 BHK Suite Desk
              </span>
              <a
                href="tel:+919216931459"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-white hover:text-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold fill-gold" />
                <span>+91 92169 31459</span>
              </a>
            </div>
            <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-gold/25 hover:border-gold transition-all duration-300 text-center hover:scale-102">
              <span className="text-[10px] font-black text-gold tracking-widest uppercase block mb-1">
                2 BHK Family Desk
              </span>
              <a
                href="tel:+916378410090"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-white hover:text-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold fill-gold" />
                <span>+91 63784 10090</span>
              </a>
            </div>
            <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-gold/25 hover:border-gold transition-all duration-300 text-center hover:scale-102">
              <span className="text-[10px] font-black text-gold tracking-widest uppercase block mb-1">
                3 BHK Royal Desk
              </span>
              <a
                href="tel:+919414285112"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-white hover:text-gold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-gold fill-gold" />
                <span>+91 94142 85112</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright notice & single small "Admin Login" link */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            © {currentYear} CALGON HOTEL. ALL RIGHTS RESERVED. DESIGNED WITH PRECISION.
          </p>

          {/* A single small "Admin Login" link/button (no other admin links anywhere else on the site) */}
          <button
            onClick={onAdminClick}
            className="flex items-center gap-1.5 text-gray-500 hover:text-gold text-xs font-bold uppercase tracking-widest transition-colors border border-dashed border-gray-700/50 hover:border-gold px-3.5 py-1.5 rounded-md cursor-pointer focus:outline-none"
            id="btn-footer-admin-login"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Admin Login</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
