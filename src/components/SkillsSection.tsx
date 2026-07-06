import { skillsData } from "@/data/skillsData";

export default function SkillsSection() {
  return (
    <section id="skills" className=" ">
      <div className="max-w-5xl mx-auto px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillsData.map((cat) => (
            <div
              key={cat.title}
              className="
                rounded-xl
                border border-gray-200 dark:border-neutral-800
                bg-gray-50 dark:bg-neutral-900
                p-6
              "
            >
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-6 bg-indigo-500 rounded-full" />
                <h3 className="font-semibold text-lg">{cat.title}</h3>
              </div>

              {/* Rated Skills */}
              {cat.type === "rated" && (
                <div className="space-y-3">
                  {cat.skills.map((s) => (
                    <div
                      key={s.name}
                      className="flex justify-between items-center text-sm"
                    >
                      <span>{s.name}</span>

                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-500">{s.level}</span>
                        <SkillBar level={s.level!} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* List Skills */}
              {cat.type === "list" && (
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <span
                      key={s.name}
                      className="
                        px-3 py-1
                        rounded-full
                        text-xs
                        bg-white dark:bg-neutral-900
                        border border-gray-300 dark:border-neutral-600
                      "
                    >
                      {s.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({
  level,
}: {
  level: "Proficient" | "Intermediate" | "Fair" | "Basic";
}) {
  const levelValue = {
    Proficient: 90,
    Intermediate: 65,
    Fair: 55,
    Basic: 35,
  };

  return (
    <div className="w-28">
      <div className="h-2 w-full bg-gray-200 dark:bg-neutral-700 rounded-full">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-indigo-400 to-indigo-600"
          style={{ width: `${levelValue[level]}%` }}
        />
      </div>
    </div>
  );
}
