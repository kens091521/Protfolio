"use client";

import { motion } from "framer-motion";

interface SingleImagePreviewProps {
  image: string;
}

export default function SingleImagePreview({ image }: SingleImagePreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="
        w-full
        max-w-md
        mx-auto
        rounded-2xl
        overflow-hidden
        shadow-2xl
      "
      style={{
        padding: 20
      }}
    >
      <img
        src={image}
        alt="project preview"
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}