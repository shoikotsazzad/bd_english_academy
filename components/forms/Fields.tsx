"use client";

import { useId, type ReactNode } from "react";

export const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 hover:border-brand/40 focus:border-brand focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/10 disabled:bg-lavender-50 sm:text-sm";

type Base = { label: string; name: string; error?: string; hint?: string; required?: boolean; className?: string };

function Wrap({ id, label, error, hint, required, className = "", children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-danger" aria-hidden> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 flex items-start gap-1 text-sm text-danger">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) => (error ? `${id}-err` : hint ? `${id}-hint` : undefined);

export function TextField(p: Base & { value: string; onChange: (v: string) => void; type?: string; autoComplete?: string; inputMode?: "tel" | "email" | "text"; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap {...p} id={id}>
      <input id={id} name={p.name} type={p.type ?? "text"} value={p.value} onChange={(e) => p.onChange(e.target.value)} autoComplete={p.autoComplete} inputMode={p.inputMode}
        placeholder={p.placeholder} required={p.required} aria-invalid={Boolean(p.error)} aria-describedby={describedBy(id, p.error, p.hint)} className={inputCls} />
    </Wrap>
  );
}

export function SelectField(p: Base & { value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap {...p} id={id}>
      <select id={id} name={p.name} value={p.value} onChange={(e) => p.onChange(e.target.value)} required={p.required} aria-invalid={Boolean(p.error)}
        aria-describedby={describedBy(id, p.error, p.hint)} className={`${inputCls} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b5f7a%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10`}>
        <option value="">{p.placeholder ?? "Select…"}</option>
        {p.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Wrap>
  );
}

export function TextAreaField(p: Base & { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap {...p} id={id}>
      <textarea id={id} name={p.name} rows={p.rows ?? 4} value={p.value} onChange={(e) => p.onChange(e.target.value)} placeholder={p.placeholder}
        required={p.required} aria-invalid={Boolean(p.error)} aria-describedby={describedBy(id, p.error, p.hint)} className={inputCls} />
    </Wrap>
  );
}
