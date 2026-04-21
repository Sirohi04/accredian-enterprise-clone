export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-700">Accredian</h1>

        <div className="hidden space-x-6 md:flex">
          <a href="#features" className="hover:text-blue-600">
            Features
          </a>
          <a href="#programs" className="hover:text-blue-600">
            Programs
          </a>
          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}