"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";

export default function NewsletterForm({ dict }: { dict: Dictionary["newsletter"] }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    // TODO: connect to your newsletter provider / API route
    setSubmitted(true);
    setEmail("");
  }

  if (submitted) {
    return (
      <p className="mt-6 rounded-full border border-orange-200 bg-orange-50 px-5 py-3 text-[13px] text-orange-700">
        {dict.thanks}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 flex items-center rounded-full border border-zinc-200 bg-white p-1.5 pl-5 shadow-sm focus-within:border-orange-400"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        {dict.emailLabel}
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={dict.placeholder}
        className="min-w-0 flex-1 bg-transparent text-[13px] text-zinc-800 placeholder:text-zinc-400 focus:outline-none"
      />
      <button
        type="submit"
        className="flex shrink-0 items-center gap-1.5 rounded-full bg-linear-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-[13px] font-medium text-white transition hover:from-orange-600 hover:to-orange-700"
      >
        {dict.subscribe}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </form>
  );
}
