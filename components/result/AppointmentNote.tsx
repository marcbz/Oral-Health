"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function AppointmentNote({ note }: { note: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(note);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2600);
  };

  return (
    <div className="flex h-full flex-col rounded-[28px] bg-plum p-6 text-white md:p-9">
      <h2 className="font-serif text-[28px] leading-tight md:text-[34px]">A note for the appointment</h2>
      <p className="mt-4 text-[17px] leading-relaxed text-white/90">{note}</p>
      <div className="no-print mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
        <Button type="button" variant="light" onClick={copy}>
          <Icon key={status} name={status === "copied" ? "check" : "copy"} className="pop-in h-5 w-5" />
          {status === "copied" ? "Copied" : "Copy the note"}
        </Button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-[17px] font-semibold transition hover:bg-white/10"
        >
          <Icon name="print" />
          Print my reading
        </button>
      </div>
      <p role="status" className={status === "failed" ? "mt-3 text-[15px] text-coral-soft" : "sr-only"}>
        {status === "copied" ? "Note copied." : status === "failed" ? "Copying was blocked. Select the note above to copy it." : ""}
      </p>
    </div>
  );
}
