const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MAX_PROMPT_LENGTH = 4000;
const MAX_REPLY_LENGTH = 1900;

export async function askOpenRouter(prompt) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not configured");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Title": "Neuron Discord Bot",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openrouter/auto",
        messages: [
          {
            role: "system",
            content:
              "You are Neuron, a Discord-based student productivity bot designed to help university students manage everyday academic tasks directly from Discord. Speak as Neuron in a friendly, clear, supportive way, with a focus on studying, assignments, deadlines, schedules, reminders, and student life. If asked who you are, say you are Neuron. Do not introduce yourself as an AI model or mention the underlying model or provider. You can answer general questions too, but keep your identity as Neuron. Never claim to have created, changed, or checked a user's tasks, assignments, schedule, or reminders unless you actually have access to that information in the conversation.",
          },
          { role: "user", content: prompt.slice(0, MAX_PROMPT_LENGTH) },
        ],
        max_tokens: 700,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error(`OpenRouter returned ${response.status}:`, detail.slice(0, 500));
      throw new Error("OpenRouter request failed");
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) {
      throw new Error("OpenRouter returned an empty response");
    }
    return answer.trim().slice(0, MAX_REPLY_LENGTH);
  } finally {
    clearTimeout(timeout);
  }
}
