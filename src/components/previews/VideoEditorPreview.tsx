"use client";

import { motion } from "framer-motion";

export default function VideoEditorFullPreview() {
  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-xl overflow-hidden bg-[#0b0f16] shadow-lg">

      {/* ================= Fake Video Frame ================= */}
      <div className="relative w-full aspect-video bg-black">
        <img
          src="/preview/editor-frame.gif"
          alt="editor frame"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />

        {/* Caption overlay */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="
            absolute bottom-6 left-1/2 -translate-x-1/2
            bg-black/70 text-white text-xs
            px-4 py-2 rounded
          "
        >
          Auto captioning in progress…
        </motion.div>
      </div>

      {/* ================= Timeline ================= */}
      <div className="relative px-4 py-3 space-y-2 bg-[#0f1523]">

        {/* Caption Track */}
        <TrackRow height="h-8">
          <CaptionClip label="Hello" />
          <CaptionClip label="World" delay={0.2} />
        </TrackRow>

        {/* Video Track (Green + thumbnails) */}
        <TrackRow height="h-14">
          <VideoClip img="/preview/clip-1.png" />
          <VideoClip img="/preview/clip-2.png" delay={0.15} />
          <VideoClip img="/preview/clip-3.png" delay={0.3} />
        </TrackRow>

        {/* Audio Track (Yellow waveform) */}
        <AudioWaveform />

        {/* Playhead */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 bottom-0 w-[2px] bg-red-500"
        />
      </div>
    </div>
  );
}

/* ================= Sub Components ================= */

function TrackRow({
  children,
  height,
}: {
  children: React.ReactNode;
  height: string;
}) {
  return (
    <div
      className={`relative ${height} bg-[#131a2a] rounded flex items-center gap-2 px-2 overflow-hidden`}
    >
      {children}
    </div>
  );
}

function CaptionClip({
  label,
  delay = 0,
}: {
  label: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2.5, delay, repeat: Infinity }}
      className="
        h-5 px-2 rounded
        bg-purple-500 text-white text-[10px] font-medium
        flex items-center
      "
    >
      {label}
    </motion.div>
  );
}

function VideoClip({
  img,
  delay = 0,
}: {
  img: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ opacity: [0.85, 1, 0.85] }}
      transition={{ duration: 2.5, delay, repeat: Infinity }}
      className="
        relative h-10 w-24
        rounded overflow-hidden
        border border-green-400
        bg-green-600
      "
    >
      <img
        src={img}
        alt="clip"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
    </motion.div>
  );
}

function AudioWaveform() {
  return (
    <div className="relative h-12 bg-[#131a2a] rounded overflow-hidden px-2 flex items-center">
      <div className="flex items-end gap-[2px] w-full">
        {Array.from({ length: 70 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: ["30%", "90%", "40%"] }}
            transition={{
              duration: 1.5,
              delay: i * 0.015,
              repeat: Infinity,
            }}
            className="w-[3px] bg-yellow-400 rounded-sm"
          />
        ))}
      </div>
    </div>
  );
}