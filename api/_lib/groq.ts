/**
 * Shared Groq helpers for the serverless function and the Vite dev middleware.
 * Lives outside the function entrypoint (underscore prefix) so Vercel does not
 * treat it as a route.
 */
export const GROQ_MODEL = "openai/gpt-oss-120b";
export const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export const TASK_TYPES = [
  "bug",
  "feature",
  "angry_customer",
  "investor_ping",
] as const;

export type TaskTypeName = (typeof TASK_TYPES)[number];

export const isTaskType = (value: unknown): value is TaskTypeName =>
  typeof value === "string" &&
  (TASK_TYPES as readonly string[]).includes(value);

/** Same messages in dev and production, so local testing means something. */
export function buildMessages(type: TaskTypeName) {
  return [
    {
      role: "system",
      content:
        "You are a witty SaaS operations manager. Generate a short, funny, and realistic task title for a game called 'Stack Panic'. The task type is provided. Keep it under 60 characters. Return only the title text, no quotes or prefix.",
    },
    {
      role: "user",
      content: `Generate a title for a task of type: ${type.replace("_", " ")}`,
    },
  ];
}

/** Trims, strips wrapping quotes, drops newlines and caps the length. */
export function sanitizeTitle(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const title = raw
    .replace(/^["'\s]+|["'\s]+$/g, "")
    .replace(/\s+/g, " ")
    .slice(0, 60)
    .trim();
  return title || null;
}
