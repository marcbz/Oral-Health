"use client";

import { useState } from "react";
import Image from "next/image";
import { GuideSample, guideSamples, type GuideSampleId } from "@/components/offer/guideSamples";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { PRODUCT_IMAGE, PRODUCT_IMAGE_ALT } from "@/lib/product";

function Preview({ id, fill = false }: { id: GuideSampleId; fill?: boolean }) {
  if (id === "cover") {
    return (
      <Image
        src={PRODUCT_IMAGE}
        alt={PRODUCT_IMAGE_ALT}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 560px"
        className="object-cover"
      />
    );
  }
  return <GuideSample id={id} fill={fill} />;
}

function Thumb({ id }: { id: GuideSampleId }) {
  if (id === "cover") {
    return (
      <Image
        src={PRODUCT_IMAGE}
        alt=""
        fill
        sizes="88px"
        className="object-cover"
      />
    );
  }
  return (
    <span className="flex h-full flex-col bg-[#f6efe8] p-1">
      <span className="flex min-w-0 flex-1 flex-col bg-white px-1 py-1 shadow-sm">
        <span className="h-1 w-1/2 bg-coral/70" />
        <span className="mt-1 h-1.5 w-2/3 bg-plum/25" />
        <span className="mt-1 h-1 w-full bg-line" />
        <span className="mt-1 h-1 w-4/5 bg-line" />
        <span className="mt-1 h-1 w-3/5 bg-line" />
      </span>
    </span>
  );
}

export function OfferGallery() {
  const [id, setId] = useState<GuideSampleId>("cover");
  const [open, setOpen] = useState(false);
  const current = guideSamples.find((sample) => sample.id === id) ?? guideSamples[0];
  const index = guideSamples.findIndex((sample) => sample.id === id);
  const move = (step: number) => {
    const next = (index + step + guideSamples.length) % guideSamples.length;
    setId(guideSamples[next].id);
  };

  return (
    <div>
      <div
        className={`relative overflow-hidden border border-line bg-petal ${
          id === "cover" ? "aspect-square" : "min-h-[460px] sm:min-h-[520px]"
        }`}
      >
        {id === "cover" ? (
          <Preview id={id} />
        ) : (
          <div className="absolute inset-0">
            <Preview id={id} fill />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous preview"
            onClick={() => move(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-plum"
          >
            <Icon name="back" />
          </button>
          <button
            type="button"
            aria-label="Next preview"
            onClick={() => move(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-plum"
          >
            <Icon name="arrow" />
          </button>
          <p className="text-[13px] text-muted">{current.label}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-h-11 rounded-full border border-line bg-white px-4 text-[13px] font-semibold text-plum"
        >
          Enlarge
        </button>
      </div>

      <div className="mt-3 grid grid-cols-6 gap-2" aria-label="Guide previews">
        {guideSamples.map((sample) => (
          <button
            key={sample.id}
            type="button"
            aria-pressed={sample.id === id}
            aria-label={sample.label}
            onClick={() => setId(sample.id)}
            className={`relative aspect-[3/4] overflow-hidden border ${
              sample.id === id ? "border-plum" : "border-line"
            }`}
          >
            <Thumb id={sample.id} />
            <span className="absolute inset-x-0 bottom-0 bg-white/90 px-0.5 py-0.5 text-center text-[9px] font-medium leading-tight text-plum sm:text-[10px]">
              {sample.label}
            </span>
          </button>
        ))}
      </div>

      <Modal open={open} title={current.label} onClose={() => setOpen(false)}>
        <div className={`relative overflow-hidden bg-petal ${id === "cover" ? "aspect-square" : "h-[min(68dvh,560px)]"}`}>
          {id === "cover" ? <Preview id={id} /> : <Preview id={id} fill />}
        </div>
        <button type="button" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-plum" onClick={() => setOpen(false)}>
          <Icon name="close" className="h-4 w-4" />
          Close preview
        </button>
      </Modal>
    </div>
  );
}
