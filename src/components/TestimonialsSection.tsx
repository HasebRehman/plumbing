"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1); // 1 = right-to-left, -1 = left-to-right

  const reviews = [
    {
      name: "Carlos & Maria Rodriguez",
      location: "Charlotte, NC",
      review:
        "Soto Plumbing did an amazing job replacing all our bathroom and kitchen fixtures! Hablan español perfecto, nos explicaron todo con detalles y el precio fue muy justo.",
      rating: 5,
    },
    {
      name: "David Miller",
      location: "Concord, NC",
      review:
        "Woke up with zero hot water. Called Soto Plumbing and a licensed master plumber was at my house within 45 minutes. Extremely professional, clean, and knowledgeable.",
      rating: 5,
    },
    {
      name: "Sarah Jenkins",
      location: "Greensboro, NC",
      review:
        "They located a hidden pipe leak behind our laundry wall without tearing up our floors. Honest pricing, licensed plumbers, and prompt cleanup. Highly recommended!",
      rating: 5,
    },
    {
      name: "Javier & Elena Gomez",
      location: "Raleigh, NC",
      review:
        "Excelente servicio. El equipo de Israel Soto trabajó rápidamente y dejó todo Impecable. Nos sentimos totalmente tranquilos con su garantía de trabajo.",
      rating: 5,
    },
    {
      name: "Marcus Vance",
      location: "Durham, NC",
      review:
        "Soto Plumbing handled our restaurant fixture upgrades seamlessly. Upfront pricing, full NC code compliance, and zero downtime for our business.",
      rating: 5,
    },
  ];

  const handleNext = () => {
    setDirection(1); // Right arrow clicked -> Move right-to-left
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1); // Left arrow clicked -> Move left-to-right
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleDotClick = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // Compute visible 3 reviews window statically
  const getVisibleReviews = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const idx = (currentIndex + i) % reviews.length;
      visible.push(reviews[idx]);
    }
    return visible;
  };

  const visibleReviews = getVisibleReviews();

  // Motion variants for directional sliding
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 70 : -70,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -70 : 70,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="py-8 sm:py-10 lg:py-24 bg-white dark:bg-slate-900 relative overflow-hidden border-t border-slate-200 dark:border-slate-700">
      {/* Ambient Orange Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6B00]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight mb-3 sm:mb-4">
            Trusted By Homeowners <span className="orange-gradient-text block">Across NC</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-normal">
            Read what our clients say about our master plumbing craftsmanship and bilingual service.
          </p>
        </div>

        {/* Directional Interactive Review Carousel */}
        <div className="relative py-2 min-h-[300px]">

          {/* Main Cards Grid with Directional Slide Motion */}
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {visibleReviews.map((rev, idx) => (
                <div
                  key={`${rev.name}-${idx}`}
                  className={`rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/90 shadow-[0_20px_50px_rgba(15,23,42,0.14)] hover:border-[#FF6B00]/50 transition-all duration-300 flex-col justify-between relative ${
                    idx === 0
                      ? "flex"
                      : idx === 1
                      ? "hidden sm:flex"
                      : "hidden lg:flex"
                  }`}
                >
                  <div>
                    {/* Rating & Quote Icon */}
                    <div className="flex items-center justify-between mb-5 sm:mb-6">
                      <div className="flex items-center gap-1 text-[#FF6B00]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#FF6B00]" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-slate-200" />
                    </div>

                    {/* Review Text */}
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6 font-normal">
                      "{rev.review}"
                    </p>
                  </div>

                  {/* Reviewer Details */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{rev.name}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">{rev.location}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Simple Clean Controls: Left/Right Arrow Buttons & Dot Indicators */}
          <div className="flex items-center justify-between sm:justify-center gap-4 mt-6 sm:mt-8">
            <button
              onClick={handlePrev}
              aria-label="Previous Review (Left to Right)"
              className="p-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-md text-slate-700 dark:text-slate-300 hover:text-[#FF6B00] hover:border-[#FF6B00]/50 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? "w-7 bg-[#FF6B00]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next Review (Right to Left)"
              className="p-3 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-md text-slate-700 dark:text-slate-300 hover:text-[#FF6B00] hover:border-[#FF6B00]/50 active:scale-95 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
