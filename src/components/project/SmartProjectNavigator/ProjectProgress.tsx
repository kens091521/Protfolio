"use client";

interface Props {
  projects: {
    type: "academic" | "job";
    important?: boolean;
  }[];
  current: number;
}

export default function ProjectProgress({ projects, current }: Props) {
  return (
    <div
      className="
        fixed right-6 top-1/2 -translate-y-1/2
        z-50 flex flex-col gap-3
      "
    >
      {projects.map((p, i) => {
        const baseColor =
          p.type === "academic"
            ? "bg-blue-500"
            : "bg-emerald-500";

        return (
          <div
            key={i}
            className="relative flex items-center justify-center"
          >
            {/* Dot */}
            <div
              className={`
                w-2 rounded-full transition-all duration-300
                ${i === current ? "h-8" : "h-4 opacity-40"}
                ${baseColor}
              `}
            />

            {/* Star */}
            {p.important && (
              <span className="absolute left-4 text-yellow-400 text-xs">
                ★
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}