import { TaskType } from "@/game/types";

/**
 * Asks the serverless proxy for a dynamic task title.
 * Falls back to null when the proxy or AI is unavailable, and the caller
 * then uses a curated title.
 */
export async function generateTaskTitle(type: TaskType): Promise<string | null> {
  try {
    const response = await fetch("/api/generate-task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    });

    if (!response.ok) {
      throw new Error(`Task title API responded ${response.status}`);
    }

    const data = await response.json();
    const title = typeof data.title === "string" ? data.title.trim() : "";
    return title ? title.slice(0, 60) : null;
  } catch (error) {
    // AI titles are optional. The game keeps playing with curated titles.
    console.warn("AI task title unavailable:", error);
    return null;
  }
}
