"use client";

import { useState } from "react";
import PhoneModal from "./PhoneModal";

interface ProjectGalleryProps {
  images: string[];
}

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
        {images.map((src, i) => {
          const isVideo = src.toLowerCase().endsWith('.mp4');
          return (
            <div
              key={i}
              onClick={() => setActiveImage(src)}
              className="
                cursor-pointer
                overflow-hidden
                rounded-xl
                bg-gray-100 dark:bg-neutral-800
                aspect-video
                hover:scale-[1.05]
                transition-transform duration-300
              "
            >
              {isVideo ? (
                <video
                  src={src}
                  className="w-full h-full object-cover"
                  controls={false}
                  muted
                 autoPlay
                  preload="metadata"
                  poster={src.replace(/\.mp4$/, '.jpg')}
                />
              ) : (
                <img
                  src={src}
                  alt={`gallery-${i}`}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Modal */}
      <PhoneModal
        image={activeImage}
        onClose={() => setActiveImage(null)}
      />
    </>
  );
}