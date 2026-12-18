"use client";

import { Sparkles } from "lucide-react";
import { fmtDate } from "@/lib/format";
import { useUpcoming } from "./useUpcoming";

/** Floating "Next batch" card on the hero; hides itself if no batch is upcoming. */
export function NextBatchCard({ batches }: { batches: { course: string; startDate: string }[] }) {
  const next = useUpcoming(batches)[0];
  if (!next) return null;
  return (
    <div className="absolute -top-5 right-4 hidden items-center gap-3 rounded-2xl bg-night px-4 py-3 text-white shadow-xl sm:flex lg:-right-4">
      <Sparkles className="h-5 w-5 text-gold" aria-hidden />
      <span className="text-sm"><span className="block text-white/70">Next batch starts</span><span className="font-semibold">{next.course} · {fmtDate(next.startDate, { day: "numeric", month: "short" })}</span></span>
    </div>
  );
}
