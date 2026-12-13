import { askOpenRouter } from "../services/openrouter.service.js";

export async function handleAsk(message) {
  const prompt = message.content.slice("!ask".length).trim();
  if (!prompt) {
    await message.reply("Ask me something. Example: `!ask Explain recursion simply`");
    return;
  }

  try {
    await message.channel.sendTyping();
    const answer = await askOpenRouter(prompt);
    await message.reply(answer);
  } catch (error) {
    console.error("OpenRouter command failed:", error);
    const reply = error.message === "OPENROUTER_API_KEY is not configured"
      ? "AI answers are not configured yet. Add `OPENROUTER_API_KEY` to the bot environment."
      : "I couldn't get an answer right now. Please try again shortly.";
    await message.reply(reply);
  }
}
