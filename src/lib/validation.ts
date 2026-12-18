// Shared validation used by the forms (client) and the API routes (server).
export const enquiryTypes = [
  "Petroleum product supply",
  "Gas sales",
  "Crude sales & brokerage",
  "Storage, shipping & deliveries",
  "Risk management & derivatives",
  "Partnership or investment",
  "Media enquiry",
  "Other",
] as const;

export type ContactInput = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  enquiryType: string;
  message: string;
  consent: boolean;
};

export type FieldErrors = Partial<Record<keyof ContactInput | "form", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s.-]{7,20}$/;

export const isEmail = (v: string) => EMAIL.test(v.trim()) && v.length <= 254;

export function validateContact(input: Partial<Record<keyof ContactInput, unknown>>): {
  data?: ContactInput;
  errors: FieldErrors;
} {
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const data: ContactInput = {
    fullName: s(input.fullName, 120),
    email: s(input.email, 254),
    phone: s(input.phone, 20),
    company: s(input.company, 160),
    enquiryType: s(input.enquiryType, 80),
    message: s(input.message, 5000),
    consent: input.consent === true || input.consent === "on" || input.consent === "true",
  };
  const errors: FieldErrors = {};
  if (data.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!isEmail(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !PHONE.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (!enquiryTypes.includes(data.enquiryType as (typeof enquiryTypes)[number])) errors.enquiryType = "Please choose an enquiry type.";
  if (data.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (!data.consent) errors.consent = "Please confirm you agree to us using your details to respond.";
  return Object.keys(errors).length ? { errors } : { data, errors };
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
