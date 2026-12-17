"use client";

import { useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";

const stories = [
  {
    image: "/images/avatar-story-1-placeholder.png",
    alt: "Placeholder avatar for a customer story",
  },
  {
    image: "/images/avatar-story-2-placeholder.png",
    alt: "Placeholder avatar for a second customer story",
  },
  {
    image: "/images/avatar-story-3-placeholder.png",
    alt: "Placeholder avatar for a third customer story",
  },
];

export function PauseStories() {
  const [index, setIndex] = useState(0);
  const story = stories[index];

  return (
    <section className="mt-6" aria-label="Customer story placeholders">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-coral">Customer stories</p>
      <h2 className="mt-2 text-center font-serif text-[28px] leading-tight text-ink">What other people will say here</h2>
      <p className="mt-2 text-center text-sm text-muted">
        These cards are placeholders. Real names, quotes, and ratings will be added later.
      </p>

      <article className="mt-4 rounded-card bg-panel p-5 text-center shadow-card">
        <SafeImage
          src={story.image}
          alt={story.alt}
          width={512}
          height={512}
          className="mx-auto h-16 w-16 rounded-full object-cover"
        />
        <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-coral">Customer story placeholder</p>
        <p className="mt-2 text-base text-muted">
          Add this customer’s own words later. No rating or result is shown until a real story is ready.
        </p>
      </article>

      <div className="mt-3 flex items-center justify-center gap-2">
        {stories.map((item, storyIndex) => (
          <button
            key={item.image}
            type="button"
            aria-label={`Show placeholder story ${storyIndex + 1}`}
            aria-pressed={storyIndex === index}
            onClick={() => setIndex(storyIndex)}
            className={`h-2.5 rounded-full transition ${storyIndex === index ? "w-6 bg-coral" : "w-2.5 bg-blush"}`}
          />
        ))}
      </div>
    </section>
  );
}
