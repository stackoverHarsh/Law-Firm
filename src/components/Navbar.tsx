"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100 && !isMobileMenuOpen) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMobileMenuOpen]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav className={`w-full border-b border-outline-variant bg-background z-50 sticky top-0 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-6 md:py-8 max-w-container-max mx-auto transition-all duration-200">
          <Link href="/" className="font-headline-sm text-headline-sm tracking-tighter text-primary z-50 relative" onClick={() => setIsMobileMenuOpen(false)}>
            Law firm
          </Link>
          <div className="hidden md:flex gap-8 lg:gap-12 items-center">
            <Link href="#practice-areas" className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity duration-300">
              Practice Areas
            </Link>
            <Link href="#team" className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity duration-300">
              Our Team
            </Link>
            <Link href="#insights" className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity duration-300">
              Insights
            </Link>
            <Link href="#contact" className="font-label-caps text-label-caps text-on-surface-variant hover:opacity-60 transition-opacity duration-300">
              Contact
            </Link>
          </div>
          <div className="flex gap-4 md:gap-8 items-center z-50 relative">
            <ThemeToggle />
            <Link href="#contact" className="hidden md:inline-block font-label-caps text-label-caps text-primary border border-primary px-6 py-3 hover:bg-primary hover:text-on-primary transition-colors duration-300 rounded-none">
              Consultation
            </Link>
            <button aria-label="Menu" className="md:hidden text-primary p-2 -mr-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-background z-40 transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-center items-center gap-8 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <Link href="#practice-areas" className="font-headline-md text-headline-md text-primary hover:opacity-60 transition-opacity duration-300" onClick={() => setIsMobileMenuOpen(false)}>
          Practice Areas
        </Link>
        <Link href="#team" className="font-headline-md text-headline-md text-primary hover:opacity-60 transition-opacity duration-300" onClick={() => setIsMobileMenuOpen(false)}>
          Our Team
        </Link>
        <Link href="#insights" className="font-headline-md text-headline-md text-primary hover:opacity-60 transition-opacity duration-300" onClick={() => setIsMobileMenuOpen(false)}>
          Insights
        </Link>
        <Link href="#contact" className="font-headline-md text-headline-md text-primary hover:opacity-60 transition-opacity duration-300" onClick={() => setIsMobileMenuOpen(false)}>
          Contact
        </Link>
        <Link href="#contact" className="font-label-caps text-label-caps text-primary border border-primary px-8 py-4 mt-8 hover:bg-primary hover:text-on-primary transition-colors duration-300 rounded-none" onClick={() => setIsMobileMenuOpen(false)}>
          Schedule Consultation
        </Link>
      </div>
    </>
  );
}
