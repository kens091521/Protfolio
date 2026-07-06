"use client";

import { motion } from "framer-motion";

export default function SemanticVideoChatPreview() {
  return (
    <div className="w-full max-w-md mx-auto rounded-xl bg-[#0b0f16] p-4 space-y-4 shadow-lg">

      {/* Header */}
      <div className="text-xs text-gray-300 opacity-80">
        🤖 Video Search Assistant
      </div>

      {/* User message */}
      <ChatBubble side="right">
        Find video segments about system design interview.
      </ChatBubble>

      {/* Bot typing */}
      <TypingBubble />

      {/* Bot response */}
      <ChatBubble side="left">
        I found 3 relevant segments:
      </ChatBubble>

      {/* Video result cards */}
      <VideoResult
        title="Scalable Backend Architecture"
        time="02:13 - 03:10"
      />
      <VideoResult
        title="API Gateway Design"
        time="05:40 - 06:25"
      />

      {/* Bot idea */}
      <ChatBubble side="left">
        💡 New idea: Create a short-form video explaining
        “How to design a scalable backend in 60 seconds”.
      </ChatBubble>
    </div>
  );
}

/* ---------------- Sub Components ---------------- */

function ChatBubble({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`
        max-w-[80%] px-3 py-2 rounded-lg text-sm
        ${side === "left"
          ? "bg-gray-700 text-white self-start"
          : "bg-blue-600 text-white self-end ml-auto"}
      `}
    >
      {children}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="bg-gray-700 rounded-lg px-3 py-2 w-14">
      <motion.span
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="text-white"
      >
        ...
      </motion.span>
    </div>
  );
}

function VideoResult({
  title,
  time,
}: {
  title: string;
  time: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="
        flex items-center gap-3
        bg-[#131a2a]
        rounded-lg p-2
      "
    >
      {/* Thumbnail */}
      <div
        className="
          w-14 h-10
          bg-[url('/preview/editor-frame.gif')]
          bg-cover bg-center
          rounded
        "
      />

      <div className="flex-1">
        <div className="text-xs text-white">{title}</div>
        <div className="text-[10px] text-gray-400">{time}</div>
      </div>
    </motion.div>
  );
}