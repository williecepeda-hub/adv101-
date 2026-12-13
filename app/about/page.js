export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="font-semibold text-blue-600">GET TO KNOW ME</p>

      <h1 className="mt-3 text-4xl font-bold">
        About Me
      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
        Hi! I'm Willie Cepeda, an Information Technology student
        passionate about web development and technology.
      </p>

      <div className="mt-10 rounded-xl border border-gray-200 p-6 dark:border-gray-800">
        <h2 className="text-2xl font-bold">My Education</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          I am currently studying Information Technology and
          developing my skills in programming and web development.
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-gray-200 p-6 dark:border-gray-800">
        <h2 className="text-2xl font-bold">My Career Goal</h2>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          My goal is to become a skilled web developer and build
          useful applications that solve real-world problems.
        </p>
      </div>
    </section>
  );
}