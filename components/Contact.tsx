"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="section-line py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <p className="eyebrow mb-3">06 — Contact</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
          Let&rsquo;s build something
        </h2>
        <p className="mt-4 max-w-xl text-ash">
          Have a project, a role, or just want to talk shop? Messages sent
          here land straight in my inbox at{" "}
          <span className="text-paper">{profile.email}</span>.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8"
        >
          <div className="font-mono text-xs text-ash">
            <span className="text-amber">guest@portfolio</span>
            <span className="text-ash">:~$</span> new_message --to rana
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ash">
                Name
              </span>
              <input
                required
                name="name"
                type="text"
                placeholder="Your name"
                className="rounded-lg border border-line bg-surface2 px-4 py-3 text-paper outline-none transition-colors placeholder:text-ash/60 focus-ring focus:border-amber"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ash">
                Email
              </span>
              <input
                required
                name="email"
                type="email"
                placeholder="you@example.com"
                className="rounded-lg border border-line bg-surface2 px-4 py-3 text-paper outline-none transition-colors placeholder:text-ash/60 focus-ring focus:border-amber"
              />
            </label>
          </div>

          <label className="mt-5 flex flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-ash">
              Message
            </span>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell me what you're working on..."
              className="resize-none rounded-lg border border-line bg-surface2 px-4 py-3 text-paper outline-none transition-colors placeholder:text-ash/60 focus-ring focus:border-amber"
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-full bg-amber px-6 py-3 font-mono text-sm font-medium text-ink transition-transform hover:scale-[1.03] disabled:opacity-60 disabled:hover:scale-100 focus-ring"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "sent" && (
              <span className="font-mono text-sm text-indigo">
                Sent — thank you! I&rsquo;ll reply soon.
              </span>
            )}
            {status === "error" && (
              <span className="font-mono text-sm text-amber">
                {errorMsg || "Couldn't send that — try again in a moment."}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
