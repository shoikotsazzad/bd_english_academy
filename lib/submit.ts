// Form submission. Frontend-only for now: nothing is sent anywhere.
// To connect a backend, replace the body of submitForm with a fetch to your API, e.g.
//   const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
//   const json = await res.json(); return res.ok ? { ok: true, reference: json.id } : { ok: false, error: json.error };
// The forms only call submitForm and read its result, so the UI stays the same.
import type { FormPayload, SubmitResult } from "./types";

export async function submitForm(payload: FormPayload): Promise<SubmitResult> {
  await new Promise((r) => setTimeout(r, 900)); // simulate a network request
  void payload; // not sent anywhere in the demo
  const reference = `BEA-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return { ok: true, reference };
}
