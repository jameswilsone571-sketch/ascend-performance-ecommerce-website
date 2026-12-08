"use client";

import { useState } from "react";

const SUBJECTS = [
  "General enquiry",
  "Order support",
  "Shipping and delivery",
  "Returns and exchanges",
  "Product information",
  "Press and partnerships",
];

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: SUBJECTS[0],
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.message ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setForm({ name: "", email: "", subject: SUBJECTS[0], message: "" });
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label block text-muted">
            Name
          </label>
          <input
            id="contact-name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="field mt-2"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="label block text-muted">
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="field mt-2"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="label block text-muted">
          Subject
        </label>
        <select
          id="contact-subject"
          value={form.subject}
          onChange={(e) => update("subject", e.target.value)}
          className="field mt-2 appearance-none"
        >
          {SUBJECTS.map((s) => (
            <option key={s} value={s} className="bg-panel">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="label block text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="field mt-2 resize-y"
          placeholder="How can we help?"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-solid w-full sm:w-auto disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>

      <p
        className={`min-h-[1.25rem] text-sm ${
          status === "error" ? "text-mist" : "text-muted"
        }`}
        role="status"
      >
        {feedback}
      </p>
    </form>
  );
}
