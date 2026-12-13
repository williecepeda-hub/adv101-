
import Link from "next/link";

export default function Home() {
  return (
    <section className="mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">

      <div className="mb-8 flex h-36 w-36 items-center justify-center rounded-full border-4 border-blue-500 bg-blue-100 text-5xl font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        WC
      </div>

      <p className="mb-4 font-semibold tracking-widest text-blue-600">
        HELLO, WELCOME TO MY PORTFOLIO
      </p>

      <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-7xl">
        I'm <span className="text-blue-600">Willie Cepeda</span>
      </h1>

      <h2 className="mt-5 text-xl font-semibold text-gray-600 dark:text-gray-300 sm:text-2xl">
        Aspiring Web Developer
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-8 text-gray-500 dark:text-gray-400">
        I am an Information Technology student passionate about
        web development, programming, and technology. I enjoy
        learning new skills and creating digital solutions that
        solve real-world problems.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/projects"
          className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          View My Projects
        </Link>

        <Link
          href="/contact"
          className="rounded-lg border border-gray-400 px-8 py-3 font-semibold transition hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
        >
          Contact Me
        </Link>
      </div>

      <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-500">
        <span>💻 Web Development</span>
        <span>🚀 Technology</span>
        <span>📚 Continuous Learning</span>
      </div>

    </section>
  );
}
