"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { StudentResult } from "@/lib/types";
import { ResultCard } from "@/components/people/Cards";

/** Smooth success-story slider: swipe, arrows, dots; autoplay pauses on hover/focus and is off with reduced motion. */
export function StoriesSlider({ results, courseNames }: { results: StudentResult[]; courseNames: Record<string, string> }) {
  const [reduce] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [ref, api] = useEmblaCarousel(
    { loop: results.length > 2, align: "start", duration: reduce ? 0 : 28 },
    reduce ? [] : [Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true, stopOnFocusIn: true })],
  );
  const [index, setIndex] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => { if (api) setIndex(api.selectedScrollSnap()); }, [api]);
  useEffect(() => {
    if (!api) return;
    const init = () => { setSnaps(api.scrollSnapList()); onSelect(); };
    init();
    api.on("select", onSelect).on("reInit", init);
    return () => { api.off("select", onSelect).off("reInit", init); };
  }, [api, onSelect]);

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Student success stories">
      <div ref={ref} className="overflow-hidden">
        <div className="-ml-5 flex touch-pan-y">
          {results.map((r, i) => (
            <div key={r.id} className="min-w-0 shrink-0 grow-0 basis-[88%] pl-5 sm:basis-1/2 lg:basis-1/3" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${results.length}`}>
              <ResultCard result={r} courseName={courseNames[r.courseSlug] ?? ""} variant="slide" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex gap-1">
          {snaps.map((_, i) => (
            <button key={i} type="button" onClick={() => api?.scrollTo(i)} aria-label={`Go to story ${i + 1}`} aria-current={i === index}
              className="flex h-11 w-8 items-center justify-center">
              <span className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-line"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => api?.scrollPrev()} aria-label="Previous story" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-deep ring-1 ring-line transition hover:bg-brand hover:text-white">
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => api?.scrollNext()} aria-label="Next story" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-deep ring-1 ring-line transition hover:bg-brand hover:text-white">
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
