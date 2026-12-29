import {
  GROQ_MODEL,
  GROQ_URL,
  buildMessages,
  isTaskType,
  sanitizeTitle,
} from "./_lib/groq";

export const config = {
  runtime: "edge",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

/**
 * Proxies one task-title request to Groq so the API key stays on the server.
 * The game falls back to curated titles on any failure.
 */
export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return json({ error: "AI is not configured" }, 503);
  }

  let type: unknown;
  try {
    ({ type } = await request.json());
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }
  if (!isTaskType(type)) {
    return json({ error: "Unknown task type" }, 400);
  }

  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: buildMessages(type),
        temperature: 0.8,
        max_tokens: 30,
      }),
    });
    if (!response.ok) {
      return json({ error: "Upstream AI error" }, 502);
    }
    const data = await response.json();
    const title = sanitizeTitle(data.choices?.[0]?.message?.content);
    return title ? json({ title }) : json({ error: "Empty AI response" }, 502);
  } catch {
    return json({ error: "AI request failed" }, 502);
  }
}
