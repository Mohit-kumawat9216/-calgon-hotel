import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookingSection from "./components/BookingSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";
import { Booking } from "./types";
import { INITIAL_BOOKINGS } from "./data";

export default function App() {
  const [currentSection, setCurrentSection] = useState("home");
  const [isAdminView, setIsAdminView] = useState(false);

  // Initialize bookings with localStorage persistence or preseed defaults
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("calgon_hotel_bookings");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error("Failed to parse saved bookings", err);
      }
    }
    return INITIAL_BOOKINGS;
  });

  // Keep bookings synced to localStorage
  useEffect(() => {
    localStorage.setItem("calgon_hotel_bookings", JSON.stringify(bookings));
  }, [bookings]);

  // Support path routing/hash routing so '/admin' typed in browser URL renders it
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === "/admin" || hash === "#admin") {
        setIsAdminView(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setIsAdminView(false);
      }
    };

    // Initial check
    handleLocationChange();

    // Listen to transitions
    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  // Update URL structure as we transition
  const handleNavigateToAdminPragmatically = () => {
    setIsAdminView(true);
    window.history.pushState(null, "", "/admin");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToHomePragmatically = () => {
    setIsAdminView(false);
    window.history.pushState(null, "", "/");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentSection("home");
  };

  const handleSectionScroll = (sectionId: string) => {
    if (isAdminView) {
      setIsAdminView(false);
      window.history.pushState(null, "", "/");
    }

    setCurrentSection(sectionId);

    // Give renderers 50ms to mount before scrolling
    setTimeout(() => {
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80; // Navbar offset height
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 50);
  };

  // State mutators for Admin component
  const handleAddBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleUpdatePaymentStatus = (id: string, status: "Paid" | "Pending") => {
    setBookings((prev) =>
      prev.map((bk) => (bk.id === id ? { ...bk, paymentStatus: status } : bk))
    );
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((bk) => bk.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-dark flex flex-col font-sans select-none antialiased">
      {/* GLOBAL HEADER BAR - Rendered on both screens for flawless branding and navigability */}
      <Navbar
        onNavigate={handleSectionScroll}
        currentSection={isAdminView ? "admin" : currentSection}
      />

      {/* CONDITIONAL RENDER CORE VIEW */}
      {isAdminView ? (
        <AdminPanel
          bookings={bookings}
          onUpdatePaymentStatus={handleUpdatePaymentStatus}
          onDeleteBooking={handleDeleteBooking}
          onClose={handleNavigateToHomePragmatically}
        />
      ) : (
        <main className="flex-grow pt-0">
          {/* SECTION 1 - HERO */}
          <Hero onScrollToBooking={() => handleSectionScroll("booking")} />

          {/* SECTION 2 - BOOKING STEPS */}
          <BookingSection onAddBooking={handleAddBooking} />

          {/* SECTION 3 - GALLERY */}
          <GallerySection />
        </main>
      )}

      {/* FOOTER - Always available, containing physical addresses and admin portal trigger */}
      <Footer
        onAdminClick={handleNavigateToAdminPragmatically}
        onNavigateHome={handleNavigateToHomePragmatically}
      />
    </div>
  );
}
