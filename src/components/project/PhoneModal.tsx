"use client";

import { motion, AnimatePresence } from "framer-motion";

interface PhoneModalProps {
  image: string | null;
  onClose: () => void;
}

export default function PhoneModal({ image, onClose }: PhoneModalProps) {
  if (!image) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="
          fixed inset-0 z-50
          bg-black/70
          flex items-center justify-center
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Phone Frame */}
        <motion.div
          initial={{ scale: 0.85 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="
            w-1/2
            h-1/2

            aspect-[9/19]
            bg-black
            rounded-[36px]
            p-3
            shadow-2xl
          "
          onClick={(e) => e.stopPropagation()}
        >
          {/* Screen */}
          <div className="w-full h-full bg-white rounded-[28px] overflow-hidden bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
            {image.toLowerCase().endsWith('.mp4') ? (
              <video
                src={image}
                className="w-full h-full object-contain "
                controls
                autoPlay
                muted
                playsInline
                poster={image.replace(/\.mp4$/, '.jpg')}
              />
            ) : (
              <img
                src={image}
                className="w-full h-full object-contain "
              />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}