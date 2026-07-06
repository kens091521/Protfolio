"use client";

import { useEffect, useState } from "react";

import Header from "@/components/Header";
import ProjectSection from "@/components/project/ProjectSection";
import SmartProjectNavigator from "@/components/project/SmartProjectNavigator";
import { projectData } from "@/data/projectData";

export default function ProjectPage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrent(
              Array.from(sections).indexOf(entry.target as HTMLElement)
            );
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (index: number) => {
    const sections = document.querySelectorAll("section");
    sections[index]?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div className="relative min-h-screen bg-white dark:bg-neutral-950">
      {/* HEADER 固定於頂部 */}
      <Header />

      {/* SMART NAVIGATOR */}
      <SmartProjectNavigator
        projects={projectData}
        current={current}
        onJump={jumpTo}
      />

      {/* PROJECTS */}
      <main
        className="w-full mx-auto h-screen overflow-y-scroll lg:snap-y lg:snap-mandatory bg-white dark:bg-neutral-950 px-4 sm:px-8 pt-20"
        // pt-20: 給 header 預留空間，避免內容被蓋住
      >
        {projectData.map((proj) => (
          <ProjectSection
            key={proj.id}
            title={proj.title}
            subtitle={proj.subtitle}
            highlights={proj.highlights}
            previewType={proj.previewType}
            images={proj.images}

            type={proj.type}
          />
        ))}
      </main>
    </div>
  );
}