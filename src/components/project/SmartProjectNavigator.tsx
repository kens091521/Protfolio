"use client";

import { useEffect, useState } from "react";
import ProjectProgress from "./SmartProjectNavigator/ProjectProgress";
import ProjectTOC from "./SmartProjectNavigator/ProjectTOC";

interface Props {
  projects: {
    title: string;
    type: "academic" | "job";
    important?: boolean;
  }[];
  current: number;
  onJump: (index: number) => void;
}

export default function SmartProjectNavigator({
  projects,
  current,
  onJump
}: Props) {

  const [showTOC, setShowTOC] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleActivity = () => {
      setShowTOC(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setShowTOC(false);
      }, 1200);
    };

    window.addEventListener("scroll", handleActivity);
    // window.addEventListener("mousemove", handleActivity);
    window.addEventListener("wheel", handleActivity);

    return () => {
      window.removeEventListener("scroll", handleActivity);
      // window.removeEventListener("mousemove", handleActivity);
      window.removeEventListener("wheel", handleActivity);
    };
  }, []);

  return (
    <>
      {/* TOC (appears when moving) */}
      <div
        className={`
          fixed right-100 top-1/2 -translate-y-1/2
          transition-all duration-300
          z-50
          ${showTOC ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
        `}
      >
        <ProjectTOC
          projects={projects}
          current={current}
          onJump={onJump}
        />
      </div>

      {/* Progress (always visible) */}
      <div
        className={`
          fixed right-6 top-1/2 -translate-y-1/2
          transition-opacity duration-300
          z-51
          ${showTOC ? "opacity-30" : "opacity-100"}
        `}
      >
        <ProjectProgress
          projects={projects}
          current={current}
        />
      </div>
    </>
  );
}