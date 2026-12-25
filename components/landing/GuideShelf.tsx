import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { LIST_PRICE, SALE_PRICE, SAVE_AMOUNT } from "@/lib/pricing";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT, PRODUCT_NAME } from "@/lib/product";

const includes = ["Stage map for your own dates", "Symptom notes and cycle tracker", "Appointment script and questions"];

export function GuideShelf() {
  return (
    <section className="shell">
      <Reveal className="overflow-hidden rounded-[32px] border border-line bg-white shadow-soft md:grid md:grid-cols-2">
        <div className="group relative overflow-hidden bg-petal">
          <SafeImage
            src={PRODUCT_IMAGE}
            alt={PRODUCT_IMAGE_ALT}
            width={1000}
            height={1000}
            sizes="(max-width: 768px) 100vw, 560px"
            className="h-full w-full object-cover transition duration-700 md:group-hover:scale-[1.03]"
          />
          <span className="absolute left-5 top-5 rounded-full bg-plum px-3.5 py-1.5 text-sm font-semibold text-white">
            Save ${SAVE_AMOUNT}
          </span>
        </div>
        <div className="flex flex-col justify-center p-6 md:p-12">
          <p className="eyebrow">Optional, after your free reading</p>
          <h2 className="h-section mt-2">{PRODUCT_NAME}</h2>
          <p className="mt-3 text-muted">
            A digital workbook for keeping dates, symptoms and questions in one place between appointments.
          </p>
          <ul className="mt-5 space-y-2.5">
            {includes.map((item) => (
              <li key={item} className="flex items-center gap-3 text-base text-ink">
                <Icon name="check" className="h-5 w-5 text-coral" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="font-serif text-4xl text-ink">${SALE_PRICE}</span>
            <span className="text-lg text-muted line-through">${LIST_PRICE}</span>
            <span className="text-[15px] text-muted">PDF, one-time</span>
          </p>
          <Button href="/offer" variant="secondary" arrow className="mt-6 w-full md:w-fit">
            See what is inside
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
