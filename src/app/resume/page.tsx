import { resumeData } from "@/data/resumeData";
import ExperienceTimeline from "../../components/ExperienceTimeline";

export default function ResumePage() {
  const experience = resumeData.experience.map((exp, index) => ({
    id: index,
    title: exp.title,
    date: exp.date,
    location: exp.location,
    highlights: exp.highlights,
  }));




  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-white dark:bg-gray-900 transition-colors">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-100"></h1>
      <br />


      {/* EXPERIENCE 區塊 */}
      <section className="w-full max-w-3xl mx-auto mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100 flex items-center gap-2">
          EXPERIENCE
        </h2>
        <div className="flex flex-col gap-8">
          {resumeData.experience.map((exp, idx) => (
            <div key={exp.title + exp.date} className="flex flex-col sm:flex-row gap-4 items-start">
              {/* 左側日期 code box */}
              <div className="sm:w-40 w-full">
                <span className="block bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 font-mono px-3 py-2 rounded-lg text-sm text-center shadow">{exp.date}</span>
              </div>
              {/* 右側內容 */}
              <div className="flex-1">
                <div className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-1">{exp.title}</div>
                <div className="text-sm text-gray-700 dark:text-gray-300 mb-2">{exp.location}</div>
                <ul className="list-disc pl-5 space-y-1">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="text-gray-800 dark:text-gray-100">{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 分隔線 */}
      <div className="w-full max-w-3xl my-10 border-t border-gray-300 dark:border-gray-700 mx-auto" />

      {/* EDUCATION 區塊 */}
      <section className="w-full max-w-3xl mx-auto mt-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100 flex items-center gap-2">
          EDUCATION
        </h2>
        {resumeData.education.map((edu, idx) => (
          <div key={edu.school + edu.period} className="bg-gray-100 dark:bg-gray-800 rounded-xl shadow p-6 flex flex-col gap-2 mb-4">
            <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{edu.school}</div>
            <div className="text-sm text-gray-700 dark:text-gray-300">{edu.period}</div>
            <div className="text-base text-gray-800 dark:text-gray-200 font-medium">
              {edu.degree} <span className="text-sm text-gray-500">(GPA: {edu.gpa})</span>
            </div>
            <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">
              <span className="font-semibold">Relevant courses:</span>
              {edu.courses.map((c, i) => (
                <span key={c.name} className="ml-2">
                  {c.name} <span className="text-xs text-gray-500">({c.grade})</span>{i < edu.courses.length - 1 ? ',' : ''}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
