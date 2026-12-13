
import { projects } from "../../data/projects";

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="font-semibold text-blue-600">MY WORK</p>

      <h1 className="mt-3 text-4xl font-bold">
        My Projects
      </h1>

      <p className="mt-4 text-gray-500">
        Here are some of my academic and personal projects.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-800"
          >
            <span className="text-sm font-semibold text-blue-600">
              {project.category}
            </span>

            <h2 className="mt-4 text-xl font-bold">
              {project.title}
            </h2>

            <p className="mt-4 text-gray-500 dark:text-gray-400">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-semibold text-blue-600 hover:underline"
            >
              GitHub →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
