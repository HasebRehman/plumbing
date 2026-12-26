"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Our Approach", href: "#approach" },
    { name: "Contact Us", href: "#contact-hours-fixture" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 relative pt-8 sm:pt-10 pb-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#FF6B00]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Grid: Balanced 3-column layout */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-8 lg:gap-16 pb-14 border-b border-slate-800">

          {/* Left Column: Soto Logo & Description */}
          <div className="sm:col-span-5 flex flex-col items-start">
            <Link href="#hero" className="mb-0 group inline-block">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 transition-transform group-hover:scale-105">
                <Image
                  src="/img/logo-removebg-preview.png"
                  alt="Soto Plumbing LLC Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 max-w-sm sm:max-w-xs lg:max-w-md leading-relaxed font-normal">
              North Carolina's premier master licensed plumbing company. Specializing in fixture installation, emergency repairs, water heaters, and drain jetting. Hablamos Español!
            </p>
          </div>

          {/* Center Column: Navigation */}
          <div className="sm:col-span-3 pt-6">
            <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-wider uppercase mb-8 border-l-2 border-[#FF6B00] pl-3">
              Navigation
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#FF6B00] transition-colors text-slate-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Direct Contact */}
          <div className="sm:col-span-4 pt-6">
            <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-wider uppercase mb-8 border-l-2 border-[#FF6B00] pl-3">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#FF6B00]" />
                <a href="tel:704-347-9674" className="font-semibold text-white hover:text-[#FF6B00] transition-colors">
                  704-347-9674
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#FF6B00]" />
                <a href="mailto:sales@sotoplumbing.co" className="min-w-0 break-words font-semibold text-white hover:text-[#FF6B00] transition-colors">
                  sales@sotoplumbing.co
                </a>
              </p>
              <dl className="!mt-6 w-fit max-w-full rounded-2xl bg-white/5 border border-white/10 p-4 text-xs text-slate-300 leading-relaxed">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 pb-3">
                  <dt className="text-sm font-semibold text-white">Standard Hours:</dt>
                  <dd className="font-normal tabular-nums">Mon–Fri · 6:00 AM – 5:00 PM</dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-white/10 pt-3">
                  <dt className="text-sm font-semibold text-white">Weekend Emergency:</dt>
                  <dd className="font-normal">Sat–Sun · 24/7 Dispatch</dd>
                </div>
              </dl>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Centered Copyright */}
        <div className="pt-8 text-center">
          <p className="text-[11px] sm:text-xs text-slate-400 font-normal">
            © {new Date().getFullYear()} Soto Plumbing LLC. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
