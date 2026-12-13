
"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [feedback, setFeedback] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      setFeedback("Please enter a valid email address.");
      return;
    }

    setFeedback("Your message has been validated successfully!");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <p className="font-semibold text-blue-600">GET IN TOUCH</p>

      <h1 className="mt-3 text-4xl font-bold">Contact Me</h1>

      <p className="mt-4 text-gray-500">
        Have a question or want to connect? Send me a message.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-6 rounded-2xl border border-gray-200 p-8 dark:border-gray-800"
      >
        <div>
          <label className="mb-2 block font-semibold">Your Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-blue-500 dark:border-gray-700"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-blue-500 dark:border-gray-700"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message"
            rows="5"
            className="w-full rounded-lg border border-gray-300 bg-transparent p-3 outline-none focus:border-blue-500 dark:border-gray-700"
          />
        </div>

        {feedback && (
          <p className="text-sm font-semibold text-blue-600" role="status">
            {feedback}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
