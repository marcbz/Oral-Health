import { SafeImage } from "@/components/ui/SafeImage";

const stories = [
  {
    image: "/images/avatar-story-1-placeholder.png",
    alt: "Placeholder avatar for a customer story",
    label: "Customer story placeholder",
  },
  {
    image: "/images/avatar-story-2-placeholder.png",
    alt: "Placeholder avatar for a second customer story",
    label: "Customer story placeholder",
  },
  {
    image: "/images/avatar-story-3-placeholder.png",
    alt: "Placeholder avatar for a third customer story",
    label: "Customer story placeholder",
  },
];

export function StoryPlaceholders() {
  return (
    <section className="mt-12">
      <h2 className="font-serif text-[32px] leading-tight text-ink">A calmer way to look at the worry</h2>
      <p className="mt-3 text-base text-muted md:text-lg">
        Real customer stories will sit here. These cards are placeholders until those quotes are added.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <article key={story.image} className="rounded-card bg-white p-5 shadow-card">
            <SafeImage
              src={story.image}
              alt={story.alt}
              width={512}
              height={512}
              className="h-16 w-16 rounded-full object-cover"
            />
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-coral">{story.label}</p>
            <p className="mt-2 text-base text-muted">
              Add the customer’s own words later. No rating or result is shown until a real story is ready.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
