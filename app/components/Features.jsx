const features = [
  {
    title: "Scalable Programs",
    description: "Designed to support teams across departments and roles.",
  },
  {
    title: "Expert Mentors",
    description: "Learn from experienced professionals and industry leaders.",
  },
  {
    title: "Flexible Delivery",
    description: "Blended and structured learning for enterprise teams.",
  },
  {
    title: "Outcome Focused",
    description: "Track measurable progress and practical skill development.",
  },
  {
    title: "Project-Based Learning",
    description: "Employees learn by building and applying real-world solutions.",
  },
  {
    title: "Enterprise Support",
    description: "Dedicated support for smooth adoption and execution.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-gray-900 md:text-4xl">
          Key Features
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
          A structured learning ecosystem built to help enterprises upskill teams efficiently.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <div key={item.title} className="rounded-2xl border border-gray-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-3 text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}