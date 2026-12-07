export const SUPPORT_TOPICS = [
  "Help using the app",
  "Bug report",
  "Account & data deletion",
  "Report a person or content",
  "Feedback & ideas",
  "Other",
] as const;

export type SupportFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: Partial<Record<"name" | "email" | "topic" | "message" | "device", string>>;
};
