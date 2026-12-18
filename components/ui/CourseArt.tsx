import Image from "next/image";
import type { CategoryId, Course } from "@/lib/types";

// Brand illustrations per category, used until real course photos are added (course.image).
const ART: Record<CategoryId, { word: string; chip: string; bg: string; fg: string }> = {
  ielts: { word: "IELTS", chip: "Band 7+", bg: "from-[#5558d0] to-[#7f82ea]", fg: "text-white" },
  toefl: { word: "TOEFL", chip: "iBT", bg: "from-[#2c2f7a] to-[#5558d0]", fg: "text-white" },
  spoken: { word: "Hello!", chip: "Let’s talk", bg: "from-[#eae6fd] to-[#d9d4fb]", fg: "text-brand-deep" },
  grammar: { word: "Aa", chip: "Tenses", bg: "from-[#f4eee7] to-[#e6dcf6]", fg: "text-brand-deep" },
  writing: { word: "Essay", chip: "Draft 2", bg: "from-[#1e2150] to-[#3b3eab]", fg: "text-white" },
  kids: { word: "ABC", chip: "Ages 6–12", bg: "from-[#f4eee7] to-[#eae6fd]", fg: "text-brand-deep" },
  business: { word: "Meet", chip: "9:30 AM", bg: "from-[#e3e8fb] to-[#c9cff6]", fg: "text-brand-deep" },
  interview: { word: "Hired", chip: "Q & A", bg: "from-[#3b3eab] to-[#7274e0]", fg: "text-white" },
};

export function CourseArt({ course, className = "", sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw", priority = false, compact = false, chip }: {
  course: Pick<Course, "category" | "image" | "name">; className?: string; sizes?: string; priority?: boolean; compact?: boolean; chip?: string;
}) {
  if (course.image) {
    return (
      <div className={`relative overflow-hidden bg-lavender ${className}`}>
        <Image src={course.image} alt={course.name} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  const a = ART[course.category];
  const dark = a.fg === "text-white";
  return (
    <div aria-hidden className={`relative overflow-hidden bg-gradient-to-br ${a.bg} ${className}`}>
      {/* sun arc, like the logo */}
      <span className="absolute -top-10 -right-8 h-40 w-40 rounded-full border-[6px] border-white/40" />
      <span className={`absolute -bottom-12 -left-10 h-36 w-36 rounded-full ${dark ? "bg-white/10" : "bg-white/50"}`} />
      {/* open book */}
      <svg viewBox="0 0 120 40" className={`absolute right-3 bottom-3 ${compact ? "hidden" : "w-14 sm:right-4 sm:bottom-4 sm:w-24"} ${dark ? "text-white/30" : "text-brand/25"}`} fill="currentColor">
        <path d="M60 38C45 28 25 26 2 30V8c23-4 43-2 58 8 15-10 35-12 58-8v22c-23-4-43-2-58 8Z" />
      </svg>
      <div className={`absolute inset-0 flex flex-col justify-center ${compact ? "px-3" : "px-3.5 sm:px-6"}`}>
        <span className={`font-display font-semibold tracking-tight ${compact ? "text-2xl" : "text-[1.7rem] sm:text-5xl"} ${a.fg}`}>{a.word}</span>
        {!compact && <span className={`mt-1.5 w-fit rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold sm:mt-2 sm:px-3 sm:py-1 sm:text-xs bg-white text-brand-deep shadow-sm`}>{chip ?? a.chip}</span>}
      </div>
    </div>
  );
}
