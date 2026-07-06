"use client";

import { motion } from "framer-motion";
import TrackingPreview from "./previews/TrackingPreview";

type PreviewType = "tracking" | "static";

interface ProjectPreviewCardProps {
  title: string;
  subtitle: string;
  date: string;
  highlights: string[];
  previewType: PreviewType;
}

export default function ProjectPreviewCard({
  title,
  subtitle,
  date,
  highlights,
  previewType,
}: ProjectPreviewCardProps) {
  return (
    <motion.div
      initial="rest"
      animate="rest"
      whileHover="hover"
      className="
        rounded-xl overflow-hidden
        bg-gray-100 dark:bg-gray-800
        shadow transition-shadow hover:shadow-lg
      "
    >
      {/* Preview 區 */}
      <div className="relative h-48">
        {previewType === "tracking" && <TrackingPreview />}

        {previewType === "static" && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center text-white text-sm opacity-70">
            Preview
          </div>
        )}
      </div>

      {/* 內容 */}
      <div className="p-6">
        <div className="text-xs text-gray-500 mb-1">{date}</div>
        <div className="font-semibold text-lg text-gray-900 dark:text-gray-100">
          {title}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {subtitle}
        </div>

        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-800 dark:text-gray-100">
          {highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}