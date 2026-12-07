import "server-only";

/**
 * Minimal Notion client for the support inbox. Uses the REST API directly so
 * there's no SDK to keep up to date.
 *
 * The database needs these properties (names must match exactly):
 *   Name     — Title
 *   Email    — Email
 *   Topic    — Select
 *   Message  — Text
 *   Device   — Text
 *   Status   — Select   (new rows are set to "New")
 */
const NOTION_API = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

export type SupportRequest = {
  name: string;
  email: string;
  topic: string;
  message: string;
  device: string;
};

export function isNotionConfigured() {
  return Boolean(process.env.NOTION_TOKEN && process.env.NOTION_SUPPORT_DATABASE_ID);
}

/** Notion caps each rich-text item at 2,000 characters. */
function richText(value: string) {
  const chunks = value.match(/[\s\S]{1,2000}/g) ?? [];
  return chunks.map((content) => ({ type: "text" as const, text: { content } }));
}

export async function createSupportRequest(req: SupportRequest) {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_SUPPORT_DATABASE_ID;
  if (!token || !databaseId) throw new Error("Notion is not configured");

  const res = await fetch(`${NOTION_API}/pages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { database_id: databaseId },
      properties: {
        Name: { title: richText(req.name) },
        Email: { email: req.email },
        Topic: { select: { name: req.topic } },
        Message: { rich_text: richText(req.message) },
        Device: { rich_text: richText(req.device) },
        Status: { select: { name: "New" } },
      },
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Notion API ${res.status}: ${body}`);
  }
}
