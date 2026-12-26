"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

// Temporary preview point. Replace with the confirmed business location later.
const previewLocation = {
  latitude: 35.2271,
  longitude: -80.8431,
};

export default function ServingCommunitySection() {
  return (
    <section className="py-8 sm:py-10 lg:py-24 bg-white dark:bg-slate-900 relative border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

          {/* Left Side: North Carolina Map View */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0 lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden border border-slate-200/90 dark:border-slate-700/90 shadow-[0_20px_50px_rgba(15,23,42,0.14)] bg-slate-50 dark:bg-slate-800/60 p-2 relative group">
              <div className="relative h-[320px] sm:h-[380px] lg:h-[430px] w-full rounded-2xl overflow-hidden">
                <iframe
                  title="Temporary preview location in Charlotte, NC — not the business address"
                  src={`https://maps.google.com/maps?q=${previewLocation.latitude},${previewLocation.longitude}&z=12&output=embed`}
                  width="100%"
                  height="100%"
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "block",
                    width: "100%",
                    height: "100%",
                    border: 0,
                    filter: "contrast(1.02)",
                  }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 block w-full h-full"
                />
              </div>

            </div>
          </motion.div>

          {/* Right Side: Community Commitment Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight mb-4 sm:mb-6">
              SERVING YOUR <br />
              <span className="orange-gradient-text">COMMUNITY</span>
            </h2>

            <div className="space-y-3 sm:space-y-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-normal mb-6 sm:mb-8">
              <p>
                At <strong className="text-slate-900 dark:text-slate-100 font-bold">Soto Plumbing LLC</strong>, we aim to meet customer needs across the region.
              </p>
              <p className="text-slate-900 dark:text-slate-100 font-bold text-base sm:text-lg">
                That is why we serve our home state of North Carolina.
              </p>
              <p>
                Whether you need urgent emergency plumbing dispatch, fixture installations, or whole-home line maintenance, our licensed team is dedicated to providing prompt, clean, and top-quality workmanship for every household.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 shadow-md space-y-2.5 sm:space-y-3">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#FF6B00] flex-shrink-0" />
                <span className="font-outfit text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                  Licensed & Insured Plumbing Contractors
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#FF6B00] flex-shrink-0" />
                <span className="font-outfit text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                  Upfront Transparent Flat-Fee Pricing
                </span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
