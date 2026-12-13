#  Neuron 

**Neuron** is a Discord-based student productivity bot designed to help university students manage their everyday academic tasks directly from Discord.

**Live site:** [neuron-discord-bot.vercel.app](https://neuron-discord-bot.vercel.app)

![banner_image](./docs/neuron.png)

It helps students keep track of **tasks, assignments, deadlines, class schedules, and reminders** without needing to leave their Discord server.

##  Features

###  Task Management

* Add tasks
* View your tasks
* Mark tasks as completed
* Delete tasks
* Tasks are stored persistently in MongoDB

###  Assignment Management

* Add assignments with due dates
* View upcoming assignments
* Check how much time is left before a deadline
* Track assignment completion

###  Class Schedule

* Add classes to your weekly schedule
* View your complete weekly schedule
* View today's classes
* Find your next upcoming class
* See a countdown until the next class

###  Reminders

* Create time-based reminders
* View active reminders
* Receive automatic Discord DMs when reminders are due
* Reminders are processed automatically using a background scheduler

### Natural Language and AI

* Talk to Neuron in plain language to add or view tasks, assignments, classes, and reminders
* Ask general questions and get responses in Neuron's voice
* Uses OpenRouter to interpret requests and generate AI answers
* Only sends a message to OpenRouter when a user addresses Neuron by name, mentions the bot, sends it a direct message, or uses `!ask`

##  Commands

### General

| Command | Description             |
| ------- | ----------------------- |
| `!help` | Show available commands |
| `!ask <question>` | Ask an AI question through OpenRouter |
| `!reminders` | View active reminders |

#### Natural language

Address Neuron by name at the start of a server message, mention it, or send it a direct message. Neuron can understand requests to:

* Add, list, complete, or delete tasks
* Add or list assignments and check an assignment deadline
* Add a class, view the weekly schedule, see today's classes, or find the next class
* Set a reminder or view active reminders
* Answer general questions

Examples:

```text
Neuron, add a task to review my notes
Neuron, mark task 2 as complete
Neuron, add a database assignment due next Friday
Neuron, remind me in 30 minutes to take a break
Neuron, what classes do I have today?
```

For a direct message, no name or mention is needed. OpenRouter interprets addressed messages, and Neuron uses the existing command handlers and validation to carry out supported actions. If a request is missing details, Neuron asks a follow-up instead of guessing.

###  Tasks

| Command            | Description              |
| ------------------ | ------------------------ |
| `!addtask <task>`  | Add a new task           |
| `!tasks`           | View your tasks          |
| `!done <number>`   | Mark a task as completed |
| `!delete <number>` | Delete a task            |

Example:

```text
!addtask Finish OOP assignment
!tasks
!done 1
!delete 2
```

###  Assignments

| Command                         | Description                  |
| ------------------------------- | ---------------------------- |
| `!addassignment <title> <date>` | Add an assignment            |
| `!assignments`                  | View your assignments        |
| `!deadline <number>`            | Check an assignment deadline |

Example:

```text
!addassignment Finish database project 2026-09-25
!assignments
!deadline 1
```

###  Schedule

| Command               | Description               |
| --------------------- | ------------------------- |
| `!addclass <details>` | Add a class               |
| `!schedule`           | View your weekly schedule |
| `!today`              | View today's classes      |
| `!nextclass`          | View your next class      |

Example:

```text
!addclass Database Systems | Monday | 10:00 | 12:00 | Room B204
!schedule
!today
!nextclass
```

###  Reminders

| Command                    | Description           |
| -------------------------- | --------------------- |
| `!remind <time> <message>` | Create a reminder     |
| `!reminders`               | View active reminders |

Example:

```text
!remind 30m Study OOP
!remind 2h Finish database assignment
!reminders
```

Supported time formats:

```text
30m → 30 minutes
2h  → 2 hours
1d  → 1 day
```

##  Tech Stack

* **Node.js** — Runtime
* **JavaScript** — Programming language
* **Discord.js** — Discord API integration
* **OpenRouter** — Natural language command interpretation and AI answers
* **MongoDB** — Database
* **Mongoose** — MongoDB object modeling
* **Joi** — Input validation
* **date-fns** — Date and time handling
* **node-cron** — Background reminder scheduling
* **dotenv** — Environment variable management
* **Vercel** — Static landing page hosting
* **Render** — Discord bot background worker

##  Project Structure

```text
src/
├── commands/
│   ├── assignment.command.js
│   ├── ask.command.js
│   ├── help.command.js
│   ├── natural-language.command.js
│   ├── reminder.command.js
│   ├── schedule.command.js
│   └── task.command.js
│
├── config/
│   └── db.js
│
├── models/
│   ├── assignment.model.js
│   ├── reminder.model.js
│   ├── schedule.model.js
│   └── task.model.js
│
├── services/
│   ├── assignment.service.js
│   ├── openrouter.service.js
│   ├── reminder.scheduler.js
│   ├── reminder.service.js
│   ├── schedule.service.js
│   └── task.service.js
│
├── validations/
│   ├── assignment.validation.js
│   └── schedule.validation.js
│
└── server.js

public/          Static landing page and assets (Vercel)
render.yaml      Render background worker configuration
vercel.json      Vercel static output configuration
```

##  Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mwanzia-simon/DISCORD-BOT
cd DISCORD-BOT
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` in the project root, then replace the placeholder values:

```env
BOT_TOKEN=your_discord_bot_token
MONGO_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/auto
```

`OPENROUTER_API_KEY` is required for `!ask` and natural language requests. `OPENROUTER_MODEL` is optional and defaults to OpenRouter Auto; set it to a model slug from the [OpenRouter model catalog](https://openrouter.ai/models) to choose a specific model.

### 4. Run the bot locally

```bash
npm start
```

This starts only the Discord bot, MongoDB connection, and reminder scheduler. It does not start an HTTP server or serve the landing page. Database connection errors are reported in the console.

With the required environment variables configured, you should see messages
similar to:

```text
✅ Database connected successfully!
✅ Logged in as Neuron
⏰ Reminder scheduler started.
```

### 5. Deploy the landing page and bot separately

The website and bot use separate deployments from this repository. The Vercel configuration publishes only `public/`; the Render configuration starts only the bot worker.

#### Landing page on Vercel

Connect the repository to Vercel with the repository root as the project root. `vercel.json` selects the static “Other” preset, skips dependency installation and the build step, and publishes `public/`. The landing page does not need bot secrets or a running backend.

#### Discord bot on Render

Create a Render Blueprint from this repository using `render.yaml`. It defines a continuously running Node background worker with `npm ci` and `npm start`. Add `BOT_TOKEN`, `MONGO_URI`, and `OPENROUTER_API_KEY` when Render prompts for the secret values; `OPENROUTER_MODEL` is set to `openrouter/auto` by default.

The worker uses Render's `0.5c-512mb` plan, which is a paid, always-on service. If the current bot is running as a Render web service, pause that service's automatic deploy before pushing this change so it doesn't restart without an HTTP server. Then create and verify the worker; Render does not allow changing an existing service's type. Remove the old web service from the Render dashboard after the worker is online.

##  Architecture

Neuron follows a simple layered structure that separates different responsibilities:

The static site is deployed separately from the bot. The bot process has no HTTP listener and communicates with Discord, MongoDB, and OpenRouter directly.

```text
Discord Message
       ↓
Natural Language Interpreter (when Neuron is addressed)
       ↓
Command Handler
       ↓
Validation
       ↓
Service Layer
       ↓
MongoDB
```

Background reminders use:

```text
node-cron
    ↓
Check MongoDB
    ↓
Find due reminders
    ↓
Send Discord DM
    ↓
Mark reminder as completed
```

This separation keeps Discord interaction, business logic, database operations, and validation from becoming tightly coupled.

##  Future Plans

Neuron is still being actively developed. Planned features include:

* [ ] Cancel reminders
* [ ] Study tracking and statistics
* [ ] Notes
* [ ] Expense/budget tracking
* [ ] Campus events and information
* [ ] Web dashboard
* [ ] Improved command system


##  Project Goal

Neuron started as a simple Discord bot learning project and is gradually evolving into a practical **student productivity assistant**.

The goal is to make everyday academic organization easier by bringing useful student tools into a platform students already use.

---

**Built with Node.js, MongoDB, Discord.js and a lot of debugging.**
