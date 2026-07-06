import Header from "../components/Header";
import Link from "next/link";
import SkillsSection from "../components/SkillsSection";

export default function Home() {
  return (
    <>
      <Header isHome={true} />

      <main>
        {/* ================= HERO ================= */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero.jpeg')" }}
          />
          <div className="absolute inset-0 bg-black/50" />

          {/* Centered large text */}
          <div className="relative z-10 text-center px-6">
            <p className="uppercase tracking-widest text-sm text-gray-200 mb-4">
              Creative Presentation
            </p>

            <h1 className="text-[14vw] font-extrabold leading-none text-white">
              PORTFOLIO
            </h1>

            <p className="mt-6 text-gray-300 text-sm">
              Presented by Tsoi Tsz Kuen (Ken) · Developer
            </p>
            <p className="mt-6 text-gray-300 text-sm">
              <b>Second place</b> - Yang Kin Man Industrial Incubation
              Programming Training Program Competition
            </p>
            <p className="mt-6 text-gray-300 text-sm">
              <b>Participants</b> - Hong Kong ICT Awards 2024:Student Innovation
              Award
            </p>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-10 text-white animate-bounce opacity-80">
            ↓
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="bg-gray-100 dark:bg-gray-900 py-32">
          <div className="max-w-4xl mx-auto px-8 flex flex-col sm:flex-row gap-8 items-center">
            <img
              src="/avatar.JPG"
              alt="avatar"
              className="w-32 h-32 rounded-full border-4 border-white shadow"
            />

            <div>
              <h2 className="text-3xl font-bold mb-2">Tsoi Tsz Kuen</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                Full Stack Developer / Productor
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                I am a computer science student at the PolyU and have extensive
                practical experience as a software development intern at
                Advwhere Limited. I am good at translating complex and technical
                concepts into achievable goals, breaking them down into clear
                development phases, and delivering final results through
                proactive communication and rigorous progress reporting.
              </p>

              <Link
                href="/project"
                className="inline-block mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                View Projects
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section id="skills" className="bg-white dark:bg-gray-800 py-32">
          <div className="max-w-5xl mx-auto px-8">
            <h2 className="text-3xl font-bold mb-8">Skills</h2>

            <div className="space-y-12">
             <SkillsSection />
            </div>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="bg-gray-100 dark:bg-gray-900 py-32">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-3xl font-bold mb-6">Education</h2>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <p className="font-semibold text-lg">
                The Hong Kong Polytechnic University
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                BSc (Hons) in Computer Science · GPA 3.18
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

/* ===== Small Component ===== */
function SkillBox({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 shadow">
      <h3 className="font-semibold mb-4">{title}</h3>
      <ul className="flex flex-wrap gap-2 text-sm">
        {items.map((item) => (
          <li
            key={item}
            className="px-3 py-1 rounded bg-white dark:bg-gray-600"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
