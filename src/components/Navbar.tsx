"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Calendar, Phone } from "lucide-react";

import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { name: "About Us", href: "#about", id: "about" },
    { name: "Our Approach", href: "#approach", id: "approach" },
    { name: "Contact Us", href: "#contact-hours-fixture", id: "contact-hours-fixture" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
    { name: "FAQ", href: "#faq", id: "faq" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active Section Scroll Spy tracking
      const scrollPosition = window.scrollY + 160;
      const sectionIds = ["about", "approach", "contact-hours-fixture", "testimonials", "faq"];

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200/90 dark:border-slate-700/90 shadow-lg shadow-slate-900/5 py-2.5"
          : "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md py-3 border-b border-slate-200/60 dark:border-slate-700/60 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Left Side: Logo Image */}
        <Link href="#hero" className="flex items-center group py-0.5">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 -my-4 sm:-my-5 transition-transform group-hover:scale-105">
            <Image
              src="/img/logo-removebg-preview.png"
              alt="Soto Plumbing Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link text-sm font-bold transition-all py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#FF6B00] after:transition-all ${
                  isActive
                    ? "text-[#FF6B00] font-extrabold after:w-full"
                    : "text-slate-700 dark:text-slate-300 hover:text-[#FF6B00] after:w-0 hover:after:w-full"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        {/* Right Actions: Phone & Book Now */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="tel:704-347-9674"
            className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#FF6B00]/40 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
            704-347-9674
          </a>
          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#FF6B00] hover:bg-[#E05A00] transition-all flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Now
          </button>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[75px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-700 p-6 shadow-2xl flex flex-col gap-4 z-50">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`nav-link text-base font-bold py-2 border-b border-slate-100 dark:border-slate-800 ${
                  isActive ? "text-[#FF6B00] font-extrabold" : "text-slate-800 dark:text-slate-200 hover:text-[#FF6B00]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="flex flex-col gap-3 pt-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-[#FF6B00] flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </button>
            <a
              href="tel:704-347-9674"
              className="w-full py-3.5 rounded-xl text-sm font-bold text-center text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#FF6B00]" />
              Call 704-347-9674
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
