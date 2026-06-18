import { useState } from "react";
import { Menu, X } from "lucide-react";
import { HOTEL_INFO } from "../data";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  currentSection: string;
}

export default function Navbar({ onNavigate, currentSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Book Now", id: "booking" },
    { name: "Gallery", id: "gallery" },
    { name: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b-2 border-gold/40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo / Title on Left */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={() => handleLinkClick("home")}
              className="flex items-center gap-3 select-none cursor-pointer focus:outline-none group text-left"
              id="nav-logo"
            >
              {/* Refined Royal Golden Emblem Badge */}
              <div className="relative flex-shrink-0 flex items-center justify-center w-11 h-11 bg-gradient-to-br from-gold via-gold-hover to-[#9E7C1C] rounded-lg shadow-md border border-[#9E7C1C]/40 group-hover:rotate-6 transition-all duration-300">
                <span className="text-white font-serif font-black text-2xl tracking-normal drop-shadow-sm select-none">
                  C
                </span>
                {/* Micro accent corner border */}
                <div className="absolute inset-0.5 border border-white/20 rounded-md pointer-events-none" />
              </div>

              {/* Text Layout */}
              <div className="flex flex-col">
                <span className="font-serif font-black text-xl sm:text-2xl tracking-[0.16em] text-dark leading-none group-hover:text-gold transition-colors duration-300">
                  CALGON
                </span>
                <span className="font-sans font-extrabold text-[9px] sm:text-[10px] tracking-[0.3em] text-[#8C711D] uppercase leading-none mt-1">
                  HOTEL & RESIDENCY
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Links (Center-Right) */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-sm font-bold tracking-wider uppercase transition-colors duration-200 cursor-pointer ${
                  currentSection === link.id
                    ? "text-gold border-b-2 border-gold"
                    : "text-dark/85 hover:text-gold"
                }`}
                id={`nav-link-${link.id}`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Mobile Navigation controls */}
          <div className="flex items-center gap-2">
            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-dark hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold rounded-md"
              aria-label="Toggle navigation menu"
              id="nav-hamburger"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b-2 border-gold/40 animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`block w-full text-left px-4 py-3 text-base font-bold tracking-wider uppercase rounded-md transition-colors ${
                  currentSection === link.id
                    ? "bg-gold/10 text-gold font-extrabold border-l-4 border-gold"
                    : "text-dark/80 hover:bg-gold/5 hover:text-gold"
                }`}
                id={`nav-link-mob-${link.id}`}
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
