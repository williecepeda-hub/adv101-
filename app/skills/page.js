import { skills } from "../../data/skills";

export default function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="font-semibold text-blue-600">
        MY EXPERTISE
      </p>

      <h1 className="mt-3 text-4xl font-bold">
        Skills & Technologies
      </h1>

      <p className="mt-4 text-gray-500">
        Technologies and tools I have studied and practiced.
      </p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="rounded-xl border border-gray-200 p-6 text-center font-semibold transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-800"
          >
            {skill}
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl bg-blue-50 p-8 dark:bg-blue-950">
        <h2 className="text-2xl font-bold">
          My Resume
        </h2>

        <p className="mt-3 text-gray-600 dark:text-gray-300">
          View or download my resume.
        </p>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          View Resume
        </a>
      </div>
    </section>
  );
}
