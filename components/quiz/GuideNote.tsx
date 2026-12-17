import { SafeImage } from "@/components/ui/SafeImage";

type GuideNoteProps = {
  line: string;
};

export function GuideNote({ line }: GuideNoteProps) {
  return (
    <div className="mb-4 flex items-start gap-3 rounded-card bg-white p-4 shadow-soft">
      <SafeImage
        src="/images/avatar-guide-placeholder.png"
        alt=""
        width={512}
        height={512}
        className="h-12 w-12 shrink-0 rounded-full object-cover"
      />
      <p className="text-base text-ink md:text-lg">{line}</p>
    </div>
  );
}
