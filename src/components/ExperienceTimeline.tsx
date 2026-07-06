"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/* ---------- Responsive Hook ---------- */
function useIsHorizontal(breakpoint = 1000) {
  const [isHorizontal, setIsHorizontal] = useState(
    typeof window !== "undefined" ? window.innerWidth >= breakpoint : true,
  );

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const listener = () => setIsHorizontal(media.matches);
    listener();
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [breakpoint]);

  return isHorizontal;
}

/* ---------- Types ---------- */
export interface ExperienceItem {
  date: string; // "01/2023 - 12/2024"
  title: string;
  location: string;
}

/* ---------- Component ---------- */
export default function ExperienceTimeline({
  experience,
}: {
  experience: ExperienceItem[];
}) {
  const isHorizontal = useIsHorizontal(1000);

  return (
    <section className="flex flex-col items-center  px-6 justify-center px-6">
      <div >
        <div className="relative w-full max-w-6xl">
          {/* MAIN LINE */}
          <div
            className="absolute bg-neutral-800"
            style={
              isHorizontal
                ? { top: "50%", left: 0, right: 0, height: "1px" }
                : {
                    top: 0,
                    bottom: 0,
                    left: "50%",
                    width: "1px",
                    transform: "translateX(-50%)",
                  }
            }
          />

          {/* ITEMS */}
          <div
            className={`relative z-10 ${
              isHorizontal ? "flex justify-between" : "flex flex-col gap-24"
            }`}
          >
            {experience.map((exp, i) => {
              const [start, end] = exp.date.split(" - ");

              /* ---------- HORIZONTAL (FIXED) ---------- */
              /* ---------- HORIZONTAL (FINAL FIX) ---------- */
              if (isHorizontal) {
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative w-64 h-40"
                  >
                    {/* DATE — ABOVE LINE */}
                    <div className="absolute left-1/2 -translate-x-1/2 text-center">
                      <div className="text-sm font-mono tracking-widest text-neutral-700">
                        {start}
                        {end && <div>{end}</div>}
                      </div>
                    </div>

                    {/* NODE — ON LINE */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="relative">
                        <div className="w-5 h-5 border border-neutral-900 bg-[#f5f3ef]" />
                        <div className="absolute top-0 left-0 w-2 h-2 bg-neutral-900" />
                      </div>
                    </div>

                    {/* JOB — BELOW LINE */}
                    <div className="absolute left-1/2 top-[calc(50%+24px)] -translate-x-1/2 text-center">
                      <div className="text-lg font-semibold text-neutral-900">
                        {exp.title}
                      </div>
                      <div className="text-sm text-neutral-600 mt-1">
                        {exp.location}
                      </div>
                    </div>
                  </motion.div>
                );
              }

              /* ---------- VERTICAL (LEFT STYLE ONLY) ---------- */
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-[1fr_auto_1fr] items-center min-h-[120px]"
                >
                  {/* LEFT – DATE */}
                  <div className="pr-8 text-right">
                    <div className="text-sm font-mono tracking-widest text-neutral-700">
                      {start}
                      {end && <div>{end}</div>}
                    </div>
                  </div>

                  {/* CENTER – NODE (ON LINE) */}
                  <div className="relative flex justify-center">
                    <div className="absolute left-1/2 -translate-x-1/2">
                      <div className="w-5 h-5 border border-neutral-900 bg-[#f5f3ef]" />
                      <div className="absolute top-0 left-0 w-2 h-2 bg-neutral-900" />
                    </div>
                  </div>

                  {/* RIGHT – JOB */}
                  <div className="pl-8 text-left">
                    <div className="text-lg font-semibold text-neutral-900">
                      {exp.title}
                    </div>
                    <div className="text-sm text-neutral-600 mt-1">
                      {exp.location}
                    </div>
                  </div>
                </motion.div>
              );
            })}
            {isHorizontal && (
              <div className="flex items-center">
                <div className="w-0 h-0 border-t-[28px] border-t-transparent border-b-[28px] border-b-transparent border-l-[56px] border-l-neutral-900" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
