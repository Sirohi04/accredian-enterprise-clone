const programs = [
  {
    title: "Data Science",
    description:
      "Build practical data analysis, visualization, and decision-making skills for enterprise teams.",
    points: [
      "Python and data fundamentals",
      "Business analytics workflows",
      "Hands-on project exposure",
    ],
  },
  {
    title: "Web Development",
    description:
      "Train teams on modern frontend and backend technologies for real-world application development.",
    points: [
      "HTML, CSS, JavaScript",
      "React / Next.js foundations",
      "Backend and API integration",
    ],
  },
  {
    title: "AI & ML",
    description:
      "Help teams understand machine learning concepts and intelligent product development.",
    points: [
      "ML fundamentals",
      "AI-powered workflows",
      "Use-case based learning",
    ],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Develop deployment, scaling, and cloud engineering skills for modern software teams.",
    points: [
      "Cloud deployment basics",
      "CI/CD introduction",
      "Scalable architecture concepts",
    ],
  },
];

export default function Programs() {
  return (
    <section id="programs" className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Our Programs
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
          Curated learning pathways designed to solve enterprise skill gaps and
          deliver measurable outcomes.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <div
              key={program.title}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {program.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {program.description}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {program.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-6 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}