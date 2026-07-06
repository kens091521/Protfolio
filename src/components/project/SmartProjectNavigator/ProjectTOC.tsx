"use client";

interface Props {
  projects: { title: string }[];
  current: number;
  onJump: (index: number) => void;
}

export default function ProjectTOC({ projects, current, onJump }: Props) {
  return (
    <div
      className="
        fixed left-1 top-1/2 -translate-y-1/2
        bg-white/80 dark:bg-neutral-900/80
        backdrop-blur
        rounded-xl p-4
        shadow-lg
        z-50
      "
      style={{width: 'max-content' ,    marginRight: 30, zIndex: 9999}}
    >
      <p className="text-xs tracking-widest mb-3 text-gray-400">
        CONTENTS
      </p>

      <div className="flex flex-col gap-2">
        {projects.map((p, i) => (
          <button
            key={i}
            onClick={() => onJump(i)}
            className={`
              text-left text-sm transition
              ${current === i
                ? "text-blue-500 font-semibold"
                : "text-gray-500 hover:text-gray-800 dark:hover:text-white"}
            `}
          >
            {p.title}
          </button>
        ))}
      </div>
    </div>
  );
}