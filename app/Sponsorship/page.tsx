"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Handshake, ArrowRight, Award } from "lucide-react";
import CombinedBackground from "../../components/CombinedBackground";
import { SEMINAR_INFO } from "../../components/seminarData";

export default function SponsorsPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <CombinedBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative z-20 max-w-3xl w-full bg-[#FFFDF9]/92 backdrop-blur-xl rounded-3xl border-2 border-orange-200/80 shadow-2xl p-7 sm:p-11 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-700 via-amber-600 to-orange-700 text-white flex items-center justify-center mx-auto mb-5 shadow-lg">
          <Handshake className="w-8 h-8" />
        </div>

        <span className="inline-block font-mono px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
          Technical &amp; Industry Partners
        </span>

        <h1 className="font-display text-3xl sm:text-5xl font-black bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent mb-6">
          Our Sponsors &amp; Partners
        </h1>

        {/* Technical Sponsor Card */}
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-white via-[#FAF7F2] to-teal-50/60 border-2 border-teal-300/80 shadow-lg max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full mb-4">
            <Award className="w-3.5 h-3.5 text-orange-700" />
            <span>Technically Sponsored By</span>
          </div>

          <div className="bg-white rounded-xl p-4 border border-stone-200/80 shadow-sm flex items-center justify-center">
            <img
              src="/ieee-rourkela-subsection.jpg"
              alt="IEEE Rourkela Subsection"
              className="max-h-24 w-auto object-contain"
            />
          </div>

          <p className="font-display font-bold text-stone-900 text-base mt-3">
            {SEMINAR_INFO.technicalSponsor}
          </p>
        </div>

        {/* Industry Sponsors Coming Soon Note */}
        <div className="p-5 rounded-2xl bg-[#FAF7F2]/90 border border-orange-200/80 mb-8">
          <h2 className="font-display text-lg font-extrabold text-orange-800 mb-1.5">
            Industry &amp; R&amp;D Sponsors — More Coming Soon
          </h2>
          <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
            Additional industry and R&amp;D partners for the{" "}
            <strong className="text-stone-900">5-Day ECE Seminar</strong> at NIT
            Rourkela will be listed here shortly. Interested organizations can
            reach us at{" "}
            <a
              href={`mailto:${SEMINAR_INFO.contactEmail}`}
              className="font-mono text-orange-700 font-bold underline"
            >
              {SEMINAR_INFO.contactEmail}
            </a>
            {" "}or{" "}
            <a
              href={`mailto:${SEMINAR_INFO.secondaryEmail}`}
              className="font-mono text-teal-800 font-bold underline"
            >
              {SEMINAR_INFO.secondaryEmail}
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/callforspons"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white font-bold text-sm shadow-lg hover:scale-105 transition-transform"
          >
            <span>Call For Sponsors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-[#FAF7F2] border border-orange-200 text-stone-900 font-semibold text-sm hover:bg-orange-50 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
