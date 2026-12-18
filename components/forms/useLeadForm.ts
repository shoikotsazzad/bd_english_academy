"use client";

import { useState, type FormEvent } from "react";
import { submitForm } from "@/lib/submit";
import { check, cleanPhone, type Rule } from "@/lib/validate";
import type { FormKind, FormPayload } from "@/lib/types";

type Values = Record<string, string>;
export type Status = "idle" | "submitting" | "success" | "error";

/** Shared logic for every lead form: values, validation, submit, success and error states. */
export function useLeadForm<V extends Values>(kind: FormKind, initial: V, rules: Partial<Record<keyof V, Rule>>) {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof V, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [reference, setReference] = useState("");

  const set = (k: keyof V) => (v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: check(v, rules[k]!) }));
  };

  const validate = () => {
    const e: Partial<Record<keyof V, string>> = {};
    for (const k of Object.keys(rules) as (keyof V)[]) {
      const msg = check(values[k] ?? "", rules[k]!);
      if (msg) e[k] = msg;
    }
    setErrors(e);
    return e;
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const form = ev.currentTarget as HTMLFormElement;
    if (status === "submitting") return;
    const e = validate();
    if (Object.keys(e).length) {
      // Move focus to the first invalid field so keyboard and screen-reader users land on it.
      requestAnimationFrame(() => form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setStatus("submitting");
    setServerError("");
    try {
      if (typeof navigator !== "undefined" && !navigator.onLine) throw new Error("You seem to be offline. Check your connection and try again.");
      const payload: FormPayload = { kind, ...values, phone: values.phone ? cleanPhone(values.phone) : undefined, page: window.location.pathname };
      const res = await submitForm(payload);
      if (!res.ok) throw new Error(res.error);
      setReference(res.reference);
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const reset = () => { setValues(initial); setErrors({}); setStatus("idle"); setReference(""); };

  return { values, set, errors, status, serverError, reference, onSubmit, reset };
}
