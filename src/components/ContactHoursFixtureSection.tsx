"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ShieldCheck, Languages, Clock, Wrench, Calendar, ArrowRight } from "lucide-react";

interface ContactHoursFixtureSectionProps {
  onOpenBooking: () => void;
}

export default function ContactHoursFixtureSection({
  onOpenBooking,
}: ContactHoursFixtureSectionProps) {
  const hoursList = [
    { day: "Monday", hours: "6:00 AM - 5:00 PM" },
    { day: "Tuesday", hours: "6:00 AM - 5:00 PM" },
    { day: "Wednesday", hours: "6:00 AM - 5:00 PM" },
    { day: "Thursday", hours: "6:00 AM - 5:00 PM" },
    { day: "Friday", hours: "6:00 AM - 5:00 PM" },
    { day: "Saturday", hours: "Closed (Emergency Dispatch)" },
    { day: "Sunday", hours: "Closed (Emergency Dispatch)" },
  ];

  return (
    <section id="contact-hours-fixture" className="py-8 sm:py-10 lg:py-24 bg-[#F8FAFC] dark:bg-[#0B1120] relative overflow-hidden border-t border-slate-200 dark:border-slate-700">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6B00]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-10 lg:space-y-20">

        {/* Block 1: CONTACT US & HOURS Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col py-2 sm:py-4"
          >
            <div className="flex h-full flex-col">
              <h3 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-3">
                Contact <span className="orange-gradient-text">Us</span>
              </h3>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 mb-6 sm:mb-8">Have a plumbing question? Call or email our team.</p>

              <div className="space-y-5 sm:space-y-6 mb-8">
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="shrink-0 p-3.5 rounded-2xl bg-[#FF6B00]/10 text-[#FF6B00] group-has-[a:hover]:bg-[#FF6B00] group-has-[a:hover]:text-white transition-colors duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">
                      Email Inquiry
                    </span>
                    <a
                      href="mailto:sales@sotoplumbing.co"
                      className="font-outfit block w-fit max-w-full break-words text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 hover:text-[#FF6B00] transition-colors focus-visible:outline-[#FF6B00]"
                    >
                      sales@sotoplumbing.co
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 group">
                  <div className="shrink-0 p-3.5 rounded-2xl bg-[#FF6B00]/10 text-[#FF6B00] group-has-[a:hover]:bg-[#FF6B00] group-has-[a:hover]:text-white transition-colors duration-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block">
                      Direct Hotline
                    </span>
                    <a
                      href="tel:704-347-9674"
                      className="font-outfit block w-fit text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 hover:text-[#FF6B00] transition-colors focus-visible:outline-[#FF6B00]"
                    >
                      704-347-9674
                    </a>
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-outfit px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
                  Licensed Plumber
                </span>
                <span className="font-outfit px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                  <Languages className="w-4 h-4" />
                  ¡Hablamos Español!
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Operating Hours Table */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 rounded-3xl bg-white dark:bg-slate-900 p-6 sm:p-8 border border-slate-200/90 dark:border-slate-700/90 shadow-[0_12px_36px_rgba(15,23,42,0.06)]"
          >
            <div className="flex items-center justify-between gap-4 mb-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                Operating Hours
              </h3>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/10"><Clock className="w-5 h-5 text-[#FF6B00]" /></div>
            </div>

            <div>
              {hoursList.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold py-3 border-b border-slate-100 dark:border-slate-800 last:border-0 last:pb-0"
                >
                  <span className="text-slate-700 dark:text-slate-300">{item.day}</span>
                  <span
                    className={`font-outfit text-right tabular-nums ${
                      item.hours.includes("Closed")
                        ? "text-slate-500 dark:text-slate-400 font-bold"
                        : "text-[#FF6B00] font-bold"
                    }`}
                  >
                    {item.hours.includes("Closed") ? (
                      <>
                        <span className="inline-block rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs">Closed</span>
                      </>
                    ) : item.hours}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Block 2: NEED A FIXTURE? High-Impact Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-10 lg:p-12 border border-slate-800 text-center relative overflow-hidden shadow-[0_25px_60px_rgba(15,23,42,0.25)] text-white"
        >
          <div className="max-w-2xl mx-auto flex flex-col items-center">

            <div className="p-3 rounded-2xl bg-[#FF6B00]/20 text-[#FF6B00] mb-4 sm:mb-5">
              <Wrench className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3 sm:mb-4">
              Need A Fixture?
            </h3>

            <p className="text-xs sm:text-base text-slate-300 font-normal leading-relaxed mb-6 sm:mb-8">
              Schedule a visit with our licensed and insured plumbers. We offer a full variety of fixture installations and repairs that meet your exact needs.
            </p>

            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-white bg-[#FF6B00] hover:bg-[#E05A00] transition-all flex items-center justify-center gap-2.5 group"
            >
              <Calendar className="w-4 h-4" />
              Book Visit / Schedule Service
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
