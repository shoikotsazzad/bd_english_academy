"use client";

import { useEffect, useRef } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { telLink, whatsappLink } from "@/lib/format";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icon";
import type { Status } from "./useLeadForm";

export function SubmitButton({ status, label, className = "" }: { status: Status; label: string; className?: string }) {
  const busy = status === "submitting";
  return (
    <button type="submit" disabled={busy} aria-busy={busy} className={buttonClass("primary", "lg", className)}>
      {busy && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
      {busy ? "Sending…" : label}
    </button>
  );
}

export function ErrorNote({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div role="alert" className="flex items-start gap-2 rounded-xl bg-[#fdecea] px-4 py-3 text-sm text-danger">
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>{message} You can also call us on {site.phoneDisplay}.</span>
    </div>
  );
}

/** Confirmation shown after a successful submit. Takes focus so screen readers announce it. */
export function SuccessCard({ title, text, reference, onReset, resetLabel = "Send another" }: { title: string; text: string; reference: string; onReset?: () => void; resetLabel?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="animate-pop-in rounded-3xl bg-lavender-50 p-6 text-center ring-1 ring-line outline-none sm:p-8">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
        <CircleCheck className="h-7 w-7" aria-hidden />
      </span>
      <h3 className="mt-4 font-display text-2xl font-semibold text-brand-deep">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-muted">{text}</p>
      <p className="mt-3 text-sm text-muted">Reference: <span className="font-semibold text-ink">{reference}</span></p>
      {site.formsPreviewNote && (
        <p className="mx-auto mt-4 max-w-md rounded-xl bg-white px-4 py-3 text-xs text-muted ring-1 ring-line">
          This website is in preview, so form details are not sent yet. To be sure we get your request, please also call or WhatsApp us.
        </p>
      )}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <a href={telLink()} className={buttonClass("outline", "md")}><Phone className="h-4 w-4" aria-hidden />Call</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "md")}><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
        {onReset && <button type="button" onClick={onReset} className={buttonClass("ghost", "md")}>{resetLabel}</button>}
      </div>
    </div>
  );
}
