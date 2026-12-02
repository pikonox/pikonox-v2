"use server";

import { addEnquiry } from "@/lib/store";

export type EnquiryState = {
  status: "idle" | "sent" | "error";
  errors: Partial<Record<"name" | "email" | "message", string>>;
  message?: string;
};

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

/** Saves a quote request from the public contact form. */
export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(form.get("website"), 200)) return { status: "sent", errors: {} };

  const name = clean(form.get("name"), 120);
  const email = clean(form.get("email"), 200);
  const phone = clean(form.get("phone"), 40);
  const company = clean(form.get("company"), 160);
  const services = clean(form.get("services"), 600);
  const message = clean(form.get("message"), 5000);

  const errors: EnquiryState["errors"] = {};
  if (!name) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (!message) errors.message = "Tell us a little about the project.";
  if (Object.keys(errors).length) return { status: "error", errors, message: "Check the highlighted fields and send again." };

  try {
    await addEnquiry({ name, email, phone, company, services, message });
    return { status: "sent", errors: {} };
  } catch (err) {
    console.error("Could not save enquiry", err);
    return { status: "error", errors: {} };
  }
}
