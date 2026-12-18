// Browser-side form validation (the same rules a backend should repeat).

/** Bangladesh mobile: 01XXXXXXXXX or +8801XXXXXXXXX (spaces and dashes allowed). */
export const BD_PHONE = /^(?:\+?880|0)1[3-9]\d{8}$/;
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const cleanPhone = (v: string) => v.replace(/[\s-]/g, "");

export type Rule = { required?: boolean; phone?: boolean; email?: boolean; min?: number; label: string };

export function check(value: string, rule: Rule): string | undefined {
  const v = value.trim();
  if (!v) return rule.required ? `Please enter your ${rule.label.toLowerCase()}.` : undefined;
  if (rule.phone && !BD_PHONE.test(cleanPhone(v))) return "Enter a valid Bangladesh mobile number, e.g. 01712345678 or +8801712345678.";
  if (rule.email && !EMAIL.test(v)) return "Enter a valid email address, e.g. name@example.com.";
  if (rule.min && v.length < rule.min) return `${rule.label} must be at least ${rule.min} characters.`;
  return undefined;
}
