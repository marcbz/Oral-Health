import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function FinalCall({ onStart }: { onStart: () => void }) {
  return (
    <section
      className="overflow-hidden"
      style={{ background: "linear-gradient(to right, #E8AEA6, #E5A89F 45%, #D29084 80%, #C8857A)" }}
    >
      <div className="relative z-10 px-5 pt-14 text-center md:pt-20">
        <h2 className="h-section mx-auto max-w-2xl text-plum-deep">Start with the thing you noticed first</h2>
        <Button
          type="button"
          arrow
          className="cta-breathe mt-6 min-h-[58px] whitespace-nowrap px-5 text-[16px] min-[390px]:px-8 min-[390px]:text-[18px]"
          onClick={onStart}
        >
          Check Your Perimenopause Now
        </Button>
        <p className="mt-3 text-[15px] font-medium text-plum-deep">Free, private, about 2 minutes.</p>
      </div>
      <Image
        src="/images/cast-together.webp"
        alt="Five fictional women in their forties and fifties sitting together and laughing"
        width={1376}
        height={768}
        sizes="(max-width: 768px) 620px, 100vw"
        className="-mt-16 h-[330px] w-full object-cover object-[52%_100%] md:-mt-40 md:h-auto"
        style={{ maskImage: "linear-gradient(to bottom, transparent, black 24%)" }}
      />
    </section>
  );
}
