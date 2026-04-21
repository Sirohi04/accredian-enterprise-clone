export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 px-6 py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        
        {/* Left Content */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Enterprise Learning Solutions
          </p>

          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Upskill your workforce with industry-ready learning programs
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-600">
            Build future-ready teams through structured enterprise programs,
            expert-led mentorship, and outcome-focused learning experiences
            designed for measurable business impact.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-md transition hover:bg-blue-700"
            >
              Request Demo
            </a>

            <a
              href="#programs"
              className="rounded-lg border border-blue-600 px-6 py-3 font-medium text-blue-600 transition hover:bg-blue-50"
            >
              Explore Programs
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-600">
            <div>
              <span className="block text-2xl font-bold text-gray-900">500+</span>
              Learners
            </div>
            <div>
              <span className="block text-2xl font-bold text-gray-900">50+</span>
              Enterprise Clients
            </div>
            <div>
              <span className="block text-2xl font-bold text-gray-900">95%</span>
              Satisfaction Rate
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="rounded-3xl bg-white p-8 shadow-xl ring-1 ring-gray-100">
          <h3 className="text-2xl font-bold text-gray-900">
            Why enterprises choose us
          </h3>

          <p className="mt-3 text-gray-600">
            A learning ecosystem built to help organizations scale skills,
            improve outcomes, and stay competitive.
          </p>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li className="rounded-lg bg-blue-50 px-4 py-3">
              Customized learning programs aligned with business goals
            </li>
            <li className="rounded-lg bg-blue-50 px-4 py-3">
              Mentor-led and project-based learning approach
            </li>
            <li className="rounded-lg bg-blue-50 px-4 py-3">
              Scalable solutions for teams of any size
            </li>
            <li className="rounded-lg bg-blue-50 px-4 py-3">
              Better engagement, outcomes, and workforce readiness
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}