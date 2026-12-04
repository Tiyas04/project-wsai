"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  FlaskConical,
  Sparkles,
  BookOpen,
  Download,
  ArrowRight,
} from "lucide-react";
import OtherBackground from "../../components/OtherBackground";
import { SEMINAR_INFO, SEMINAR_SCHEDULE } from "../../components/seminarData";

export default function SchedulePage() {
  const [selectedDay, setSelectedDay] = useState<number | "all">(1);
  const [labsOnly, setLabsOnly] = useState(false);

  const visibleDays =
    selectedDay === "all"
      ? SEMINAR_SCHEDULE
      : SEMINAR_SCHEDULE.filter((d) => d.day === selectedDay);

  return (
    <div className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-10">
      <OtherBackground />

      <div className="relative z-20 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 font-mono px-4 py-1.5 rounded-full bg-[#FFFDF9]/90 border border-teal-300/80 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-orange-700" />
            {SEMINAR_INFO.dates} • {SEMINAR_INFO.mode} • {SEMINAR_INFO.technicalSponsor}
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-black bg-gradient-to-r from-stone-900 via-orange-700 to-teal-700 bg-clip-text text-transparent">
            5-Day Seminar &amp; Lab Schedule
          </h1>
          <div className="w-28 h-1.5 bg-gradient-to-r from-teal-700 via-amber-500 to-orange-700 mx-auto mt-3 rounded-full" />

          <p className="mt-4 max-w-3xl mx-auto text-stone-700 text-sm sm:text-base font-medium leading-relaxed bg-[#FFFDF9]/85 backdrop-blur-md border border-orange-200/80 rounded-2xl px-6 py-4 shadow-sm">
            This intensive 5-day curriculum bridges data-driven electromagnetic engineering
            with emerging quantum technologies across lectures and 8 dedicated hands-on labs.
          </p>
        </motion.div>

        {/* Controls: Day Selector + Labs Filter */}
        <div className="bg-[#FFFDF9]/92 backdrop-blur-xl rounded-2xl border-2 border-orange-200/80 p-3 sm:p-4 shadow-lg mb-8 flex flex-col lg:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SEMINAR_SCHEDULE.map((dayObj) => {
              const active = selectedDay === dayObj.day;
              return (
                <button
                  key={dayObj.day}
                  type="button"
                  onClick={() => setSelectedDay(dayObj.day)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 text-white shadow-md scale-[1.02]"
                      : "bg-[#FAF7F2] text-stone-700 border border-orange-200/70 hover:border-teal-500"
                  }`}
                >
                  <span className="font-display">Day {dayObj.day}</span>
                  <span
                    className={`ml-1.5 font-mono text-[11px] ${
                      active ? "text-amber-100" : "text-stone-500"
                    }`}
                  >
                    • {dayObj.dateLabel.replace(", 2027", "")}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedDay("all")}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedDay === "all"
                  ? "bg-stone-900 text-amber-200 shadow-md"
                  : "bg-[#FAF7F2] text-stone-700 border border-stone-300 hover:border-stone-500"
              }`}
            >
              All 5 Days
            </button>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLabsOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                labsOnly
                  ? "bg-teal-700 text-white border-teal-700 shadow"
                  : "bg-teal-50/80 text-teal-900 border-teal-300 hover:bg-teal-100"
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>{labsOnly ? "Showing Labs Only (8)" : "Filter: Labs Only"}</span>
            </button>

            <a
              href={SEMINAR_INFO.brochurePdfUrl}
              download="ECE_Seminar_Brochure_2027.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-50 text-orange-800 border border-orange-300 text-xs font-bold hover:bg-orange-100 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Brochure PDF</span>
            </a>
          </div>
        </div>

        {/* Day-by-Day Schedule Cards */}
        <div className="space-y-8">
          {visibleDays.map((dayData) => {
            const filteredSessions = labsOnly
              ? dayData.sessions.filter((s) => s.isLab)
              : dayData.sessions;

            if (filteredSessions.length === 0) return null;

            return (
              <motion.div
                key={dayData.day}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-[#FFFDF9]/95 backdrop-blur-xl rounded-3xl border-2 border-orange-200/80 shadow-xl overflow-hidden"
              >
                {/* Day Header */}
                <div className="bg-gradient-to-r from-stone-900 via-orange-950 to-teal-950 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-400/30">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-extrabold uppercase tracking-widest px-3 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40">
                        Day {dayData.day} • {dayData.weekday}
                      </span>
                      <span className="font-mono text-sm font-bold text-teal-200">
                        {dayData.dateLabel}
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-white mt-1.5">
                      {dayData.theme}
                    </h2>
                  </div>

                  <span className="font-mono text-xs text-amber-100/90 bg-white/10 px-3 py-1 rounded-full self-start sm:self-center">
                    {filteredSessions.length}{" "}
                    {filteredSessions.length === 1 ? "Session" : "Sessions"}
                  </span>
                </div>

                {/* Sessions List */}
                <div className="divide-y divide-orange-200/70">
                  {filteredSessions.map((session) => (
                    <div
                      key={`${dayData.day}-${session.sessionNumber}`}
                      className={`p-5 sm:p-6 transition-colors ${
                        session.isLab
                          ? "bg-gradient-to-r from-teal-50/45 via-[#FFFDF9] to-orange-50/35"
                          : session.isCeremony
                          ? "bg-amber-50/40"
                          : "hover:bg-[#FAF7F2]/70"
                      }`}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                        {/* Time & Session Column */}
                        <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start justify-between gap-2">
                          <span className="font-mono text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-stone-900 text-amber-200">
                            {session.sessionNumber}
                          </span>
                          <div className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-orange-800">
                            <Clock className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                            <span>{session.time}</span>
                          </div>
                        </div>

                        {/* Module & Topics Column */}
                        <div className="md:col-span-9">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <h3 className="font-display text-base sm:text-lg font-extrabold text-stone-900">
                              {session.moduleTitle}
                            </h3>
                            {session.isLab && (
                              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-700 text-white shadow-sm">
                                <FlaskConical className="w-3 h-3" />
                                Hands-On Lab
                              </span>
                            )}
                            {session.isCeremony && (
                              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600 text-white shadow-sm">
                                <Sparkles className="w-3 h-3" />
                                Plenary
                              </span>
                            )}
                            {!session.isLab && !session.isCeremony && (
                              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                                <BookOpen className="w-3 h-3" />
                                Lecture
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-stone-700 leading-relaxed">
                            {session.topics}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-10 bg-gradient-to-r from-[#FFFDF9] via-amber-50/60 to-teal-50/70 rounded-2xl border-2 border-orange-200/80 p-6 sm:p-8 text-center shadow-lg">
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-stone-900 mb-2">
            Ready to Join the 5-Day Hybrid Seminar?
          </h3>
          <p className="text-sm text-stone-600 mb-5">
            Registration deadline: <strong className="text-orange-700">{SEMINAR_INFO.registrationDeadline}</strong> • Certificates provided upon successful completion.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/RegDet"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-700 via-amber-600 to-teal-700 animate-spectrum text-white font-bold text-sm shadow-lg hover:scale-105 transition-transform"
            >
              <span>View Fees &amp; Register Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/speaker"
              className="px-6 py-3 rounded-xl bg-[#FFFDF9] border border-teal-300 text-teal-900 font-bold text-sm hover:bg-teal-50 transition-colors"
            >
              View Speakers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
