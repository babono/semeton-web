"use server";

import { createSupportRequest, isNotionConfigured } from "@/lib/notion";
import { SUPPORT_TOPICS, type SupportFormState } from "./topics";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, name: string, max: number) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function submitSupportRequest(
  _prev: SupportFormState,
  formData: FormData,
): Promise<SupportFormState> {
  // Honeypot: real people never see or fill this field.
  if (field(formData, "website", 200)) {
    return { status: "success" };
  }

  const name = field(formData, "name", 120);
  const email = field(formData, "email", 200);
  const topicInput = field(formData, "topic", 60);
  const message = field(formData, "message", 5000);
  const device = field(formData, "device", 200);

  const errors: SupportFormState["errors"] = {};
  if (!name) errors.name = "Please tell us your name.";
  if (!EMAIL.test(email)) errors.email = "Please enter an email address we can reply to.";
  if (message.length < 10) errors.message = "Please describe what’s going on (at least 10 characters).";

  const values = { name, email, topic: topicInput, message, device };
  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  const topic = (SUPPORT_TOPICS as readonly string[]).includes(topicInput) ? topicInput : "Other";

  if (!isNotionConfigured()) {
    console.error("[support] NOTION_TOKEN / NOTION_SUPPORT_DATABASE_ID are not set.");
    return {
      status: "error",
      message: "The support form isn’t set up yet. Please try again later.",
      values,
    };
  }

  try {
    await createSupportRequest({ name, email, topic, message, device: device || "—" });
    return { status: "success" };
  } catch (error) {
    console.error("[support] Failed to save request:", error);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again in a minute.",
      values,
    };
  }
}
