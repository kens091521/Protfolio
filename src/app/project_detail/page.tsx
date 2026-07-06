"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function ProjectDetailPage() {
  return (
    <main className="w-full">
      {/* =========================
          Top Navigation
      ========================== */}
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/project"
          className="flex items-center text-sm tracking-widest text-gray-500 hover:text-black transition"
        >
          <FaArrowLeft className="mr-2" />
          BACK TO PROJECTS
        </Link>
      </div>

      {/* =========================
          HERO TITLE
      ========================== */}
      <section className="min-h-screen flex items-center bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-10 w-full">
          <div className="relative z-10">
            {/* Eyebrow */}
            <p className="text-[13px] md:text-[15px] tracking-[0.25em] text-gray-400 mb-8 font-light uppercase">
              PRODUCT · AI APPLICATION
            </p>

            {/* Graphic Title */}
            <div className="flex items-end gap-8 mb-10">
              <h1
                style={{
                  fontSize: "clamp(72px, 12vw, 140px)",
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                  background:
                    "linear-gradient(90deg, #1e293b 60%, #6366f1 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "0 4px 24px rgba(99,102,241,0.12)",
                }}
                className="font-black leading-[0.95] tracking-tight"
              >
                <span className="block">TRIPPAL</span>
              </h1>

              {/* App Icon */}
              <img
                src="/preview/trippal-icon.png"
                alt="TripPal App Icon"
                className="w-20 h-20 md:w-28 md:h-28 rounded-xl shadow-lg"
                style={{ transform: "translate(-64px, 37px)" }}
              />
            </div>

            {/* Subtitle */}
            <p className="max-w-2xl text-[22px] md:text-[28px] text-gray-700 leading-snug font-semibold mb-2">
              An award-winning artificial intelligence application designed for
              intelligent trip planning and social sharing.
            </p>

            {/* Meta */}
            {/* Project Meta */}
            <div className="mt-8 text-[17px] md:text-[20px] text-black font-bold tracking-widest">
              Grade A · HKIIT · Final Year Project · 2023 – 2024
            </div>
            <div className="mt-1 text-[17px] md:text-[20px] text-black font-bold tracking-widest">
              Second Place — Yang Kin Man Industrial Incubation Programming
              Training Program
            </div>
            <div className="mt-1 text-[17px] md:text-[20px] text-black font-bold tracking-widest">
              Participant — Hong Kong ICT Awards 2024 · Student Innovation Award
            </div>
          </div>
        </div>
        {/* Floating Trophy */}
        <img
          src="/preview/trophy.png"
          alt="Award Trophy"
          className="
    hidden 
    lg:block
    absolute
    right-0
    bottom-0

    drop-shadow-2xl
    pointer-events-none
  "
          style={{
            width: 200,
            margin: 31,
            filter: "drop-shadow(0 25px 40px rgba(0,0,0,0.35))",
          }}
        />
      </section>

      {/* =========================
          APPLICATION OVERVIEW
      ========================== */}
      <section className="py-32 bg-neutral-100">
        <div className="max-w-4xl mx-auto px-10">
          <h2 className="text-4xl font-light mb-12 text-black">
            Application Overview
          </h2>

          <p className="text-[16px] leading-[1.9] text-gray-700">
            TripPal is an artificial intelligence–based travel planning and
            social sharing application that helps users effortlessly design,
            organise and share travel experiences.
            <br />
            <br />
            Powered by an AI engine, TripPal generates personalised itineraries
            based on destination, travel dates and budget. In parallel, the
            community platform allows users to browse photos, stories and
            experiences shared by others, create travel diaries and engage in
            meaningful social interactions.
            <br />
            <br />
            Designed to inspire exploration while reducing decision fatigue,
            TripPal aims to be a reliable digital companion for both trip
            planning and experience sharing.
          </p>
        </div>
      </section>

      {/* =========================
          DESIGN CONCEPT
      ========================== */}
      <section className="bg-black text-white py-36">
        <div className="max-w-6xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-24">
          {/* Text */}
          <div>
            <h2 className="text-4xl font-light mb-14">Design Concept</h2>

            <span className="inline-block text-xs tracking-widest bg-yellow-400 text-black px-3 py-1 mb-4">
              CONCEPT
            </span>

            <p className="text-[16px] leading-[1.9] text-gray-200 max-w-md">
              The design concept of TripPal is built around a clear user
              journey:
              <br />
              <strong className="text-white">
                from intelligent planning to social sharing.
              </strong>
              <br />
              <br />
              The interface focuses on reducing cognitive load during trip
              planning, ensuring that complex AI-generated information remains
              clear, readable and easy to digest.
            </p>

            <span className="inline-block text-xs tracking-widest bg-blue-500 text-black px-3 py-1 mt-14 mb-4">
              EXPERIENCE
            </span>

            <p className="text-[16px] leading-[1.9] text-gray-200 max-w-md">
              Two primary usage states are defined: planning and sharing.
              Desktop experiences emphasise structured information and
              decision-making, while mobile experiences focus on immediacy,
              storytelling and community interaction.
            </p>

            <p className="text-xs tracking-widest text-gray-400 mt-16">
              Design is not about showing more,
              <br />
              but about helping users think less.
            </p>
          </div>

          {/* Visual Placeholder */}
          <div className="flex justify-center items-center">
            <div className="w-[320px] h-[420px] flex items-center justify-center text-gray-500 text-sm">
              <video
                src="/preview/design-concept.mp4"
                loop
                muted
                autoPlay
                className="w-full h-full "
              ></video>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          UI ADOPTION
      ========================== */}
      <section className="min-h-screen grid grid-cols-1 md:grid-cols-2">
        {/* Desktop */}
        <div className="bg-white text-black flex flex-col  px-16 py-28" >
          <div>
            <h3 className="text-3xl font-light mb-6">Desktop Experience</h3>

            <p className="text-[15px] leading-[1.8] text-gray-700 max-w-md mb-12">
              The desktop interface is designed for structured and analytical
              trip planning. Users can review AI-generated itineraries, budgets
              and destination details with clarity, making it suitable for
              in-depth travel preparation.
            </p>
          </div>
          <div className="w-full max-w-lg h-[260px] flex items-center justify-center text-gray-400 h-full">
            <img src="preview/image18.gif" alt="" />
          </div>
        </div>

        {/* Mobile */}
        <div className="bg-black text-white flex flex-col  px-16 py-28" >
          <div>
            <h3 className="text-3xl font-light mb-6">Mobile Experience</h3>

            <p className="text-[15px] leading-[1.8] text-gray-300 max-w-md mb-12">
              The mobile interface emphasises real-time interaction and social
              discovery. Users can browse shared travel stories, upload photos
              and document their journeys anytime, anywhere.
            </p>
          </div>
          <div className="w-[260px]  mx-auto flex items-center justify-center text-gray-500 h-full">
            <img src="preview/image17.gif" alt="" />
          </div>
        </div>
      </section>
    </main>
  );
}
