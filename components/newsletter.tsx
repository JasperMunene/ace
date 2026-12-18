"use client";

import { useState } from "react";

// Not wired to a mailing service yet; swap the handler for a real subscribe call.
export function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="grid items-center gap-8 rounded-[40px] border-2 border-ink bg-sunny px-8 py-10 shadow-chunk-lg md:grid-cols-2 md:px-12">
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-4xl font-extrabold">A letter from Ace every Sunday</h2>
        <p className="text-[17px] leading-relaxed">
          One little story, one photo and one thing that made us laugh this week. Easy to read
          before the kids wake up.
        </p>
      </div>
      {done ? (
        <p role="status" className="font-display text-2xl font-extrabold">Thank you! See you on Sunday.</p>
      ) : (
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <label className="flex min-w-[200px] flex-1 flex-col gap-1.5 text-sm font-extrabold">
            Your email
            <input
              type="email"
              required
              placeholder="you@home.com"
              className="rounded-full border-2 border-ink bg-white px-5 py-3 text-base font-normal placeholder:text-ink/60"
            />
          </label>
          <button type="submit" className="btn bg-puddle cursor-pointer">Join the letter</button>
        </form>
      )}
    </section>
  );
}
