import "dotenv/config";
import { Client, GatewayIntentBits } from "discord.js";
import { createPublicServer } from "./public.server.js";
import { startReminderScheduler } from "./services/reminder.scheduler.js";
import {
  handleAddTask,
  handleTasks,
  handleDone,
  handleDelete,
} from "./commands/task.command.js";

import { handleHelp } from "./commands/help.command.js";
import { handleAsk } from "./commands/ask.command.js";
import { handleNaturalLanguage } from "./commands/natural-language.command.js";
import {
  handleAddAssignment,
  handleAssignments,
  handleDeadline,
} from "./commands/assignment.command.js";

import {
  handleAddClass,
  handleSchedule,
  handleToday,
  handleNextClass,
} from "./commands/schedule.command.js";

import { handleAddReminder, handleReminders } from "./commands/reminder.command.js";

import { connectDB } from "./config/db.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

client.once("clientReady", (client) => {
  console.log(`✅ Logged in as ${client.user.tag}`);
  startReminderScheduler(client);
});

client.on("error", (error) => {
  console.error("❌ Discord client error:", error);
});
client.on("shardConnecting", (id) => {
  console.log(`🔌 Shard ${id} connecting...`);
});

client.on("shardReady", (id) => {
  console.log(`✅ Shard ${id} ready!`);
});

client.on("shardDisconnect", (event, id) => {
  console.log(`🔴 Shard ${id} disconnected`, event);
});

client.on("shardReconnecting", (id) => {
  console.log(`🔄 Shard ${id} reconnecting...`);
});

client.on("shardDisconnect", (event, shardId) => {
  console.log(`🔴 Shard ${shardId} disconnected`);
  console.log("Close code:", event.code);
  console.log("Reason:", event.reason);
});

client.on("messageCreate", (message) => {
  // To prevent the bot from replaying to his messages
  if (message.author.bot) return;

  const isDirectMessage = !message.guildId;
  const mentionPattern = client.user ? new RegExp(`<@!?${client.user.id}>`, "g") : null;
  const mentionsNeuron = Boolean(client.user && message.mentions.has(client.user));
  const startsWithNeuron = /^neuron\b[,:]?/i.test(message.content.trim());
  if (isDirectMessage || mentionsNeuron || startsWithNeuron) {
    const naturalInput = message.content
      .replace(mentionPattern || /$^/, "")
      .replace(/^neuron\b[,:]?/i, "")
      .trim();
    handleNaturalLanguage(message, naturalInput);
    return;
  }

  if (message.content === "!hello") {
    message.reply("Hello, my name is Neuron! 👋");
  }

  // Handling the tasks feature
  if (message.content === "!tasks") {
    handleTasks(message);
  }

  if (message.content.startsWith("!addtask")) {
    handleAddTask(message);
  }
  if (message.content.startsWith("!done")) {
    handleDone(message);
  }
  if (message.content.startsWith("!delete")) {
    handleDelete(message);
  }

  // Handling assignment feature
  if (message.content.startsWith("!addassignment")) {
    handleAddAssignment(message);
  }
  if (message.content === "!assignments") {
    handleAssignments(message);
  }
  if (message.content.startsWith("!deadline")) {
    handleDeadline(message);
  }

  // functions to handle class scheduling
  if (message.content.startsWith("!addclass")) {
    handleAddClass(message);
  }
  if (message.content === "!schedule") {
    handleSchedule(message);
  }
  if (message.content === "!today") {
    handleToday(message);
  }
  if (message.content === "!nextclass") {
    handleNextClass(message);
  }
  // Reminder functions
  if (message.content.startsWith("!remind")) {
    handleAddReminder(message);
  }
  if (message.content === "!reminders") {
    handleReminders(message);
  }
  if (message.content === "!help") {
    handleHelp(message);
  }
  if (message.content === "!ask" || message.content.startsWith("!ask ")) {
    handleAsk(message);
  }
});

const PORT = process.env.PORT || 3000;

const server = createPublicServer();

server.listen(PORT, () => {
  console.log(`🌐 HTTP server running on port ${PORT}`);
});

connectDB().catch((error) => {
  console.error("❌ MongoDB connection failed:", error);
});

client
  .login(process.env.BOT_TOKEN)
  .then(() => {
    console.log("🤖 Discord login successful!");
  })
  .catch((error) => {
    console.error("❌ Discord login failed:", error);
  });
