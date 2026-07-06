"use client";

import { motion } from "framer-motion";

import TrackingPreview from "../previews/TrackingPreview";
import VideoEditorPreview from "../previews/VideoEditorPreview";
import SemanticVideoChatPreview from "../previews/SemanticVideoChatPreview";
import TextToSQLTreePreview from "../previews/TextToSQLTreePreview";
import SingleImagePreview from "../previews/SingleImagePreview";

import ProjectGallery from "./ProjectGallery";


type PreviewType =
  | "tracking"
  | "video-editor"
  | "semantic-video-chat"
  | "database"
  | "single-image"
  | "na";

interface ProjectSectionProps {
  title: string;
  subtitle: string;
  highlights: string[];
  previewType: PreviewType;
  type: "job" | "academic";
  images: string[];
}

export default function ProjectSection({
  title,
  subtitle,
  highlights,
  previewType,
  type,
  images,

}: ProjectSectionProps) {
  return (
    <section className="lg:h-screen snap-start flex items-center px-[8%]">
      <div
        className="grid grid-cols-1 lg:grid-cols-2 lg:gap-20
       w-full items-center"
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Trait
          <ProjectTraitBox
            label={trait.label}
            color={trait.color}
          /> */}
          {previewType === "tracking" && <TrackingPreview />}
          {previewType === "video-editor" && <VideoEditorPreview />}
          {previewType === "semantic-video-chat" && (
            <SemanticVideoChatPreview />
          )}
          {previewType === "database" && <TextToSQLTreePreview />}
          {previewType === "single-image" && (
            <SingleImagePreview image={"preview\\trippal.png"} />
          )}
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Category Tag */}
          <div className="mb-4">
            <span
              className={`
                inline-block text-xs font-semibold tracking-widest px-4 py-1 rounded-full 
                ${
                  type === "job"
                    ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                    : "bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300"
                }
              `}
            >
              {type === "job" ? "JOB PROJECT" : "ACADEMIC PROJECT"}
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold mb-4">{title}</h2>

          <p className="text-gray-500 mb-8">{subtitle}</p>

          <div className="flex flex-wrap gap-3">
            {highlights.map((h, i) => (
              <span
                key={i}
                className="
    bg-gray-100 dark:bg-neutral-800
    px-4 py-2 rounded-lg text-sm
    relative z-0
                "
              >
                {h}
              </span>
            ))}
          </div>

          <br />
          {/* CTA */}
          {title.toLowerCase().includes("trippal") && (
            <a
              href="/project_detail"
              className="
                  inline-flex items-center gap-2
                  bg-gradient-to-r from-indigo-500 to-pink-500
                  text-white font-semibold
                  px-8 py-3 rounded-full
                  shadow-lg
                  hover:scale-105
                  transition
                "
            >
              View Case Study →
            </a>
          )}
        </motion.div>

        {/* BOTTOM GALLERY */}
        <div className="lg:col-span-2">
          <ProjectGallery images={images} />
        </div>
      </div>
    </section>
  );
}
