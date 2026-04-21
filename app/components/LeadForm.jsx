"use client";

import { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.company) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Lead submitted successfully!");
        setForm({
          name: "",
          email: "",
          company: "",
          message: "",
        });
      } else {
        alert("Submission failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-3xl rounded-2xl bg-gray-50 p-8 shadow-md">
        <h2 className="text-center text-3xl font-bold text-gray-900">
          Talk to Our Team
        </h2>
        <p className="mt-3 text-center text-gray-600">
          Fill in your details and we will get back to you.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2">

          {/* Name */}
          <div className="flex flex-col">
            <label className="mb-1 text-sm font-medium text-gray-700">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="rounded border border-gray-300 p-3 text-black outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="mb-1 text-sm font-medium text-gray-700">
              Email *
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="rounded border border-gray-300 p-3 text-black outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          {/* Company */}
          <div className="flex flex-col md:col-span-2">
            <label className="mb-1 text-sm font-medium text-gray-700">
              Company *
            </label>
            <input
              type="text"
              name="company"
              placeholder="Enter your company name"
              className="rounded border border-gray-300 p-3 text-black outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
              value={form.company}
              onChange={handleChange}
            />
          </div>

          {/* Message */}
          <div className="flex flex-col md:col-span-2">
            <label className="mb-1 text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              name="message"
              rows="4"
              placeholder="Write your message..."
              className="rounded border border-gray-300 p-3 text-black outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
              value={form.message}
              onChange={handleChange}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 md:col-span-2"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

        </form>
      </div>
    </section>
  );
}