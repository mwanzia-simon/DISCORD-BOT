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

##  Commands

### General

| Command | Description             |
| ------- | ----------------------- |
| `!help` | Show available commands |
| `!ask <question>` | Ask an AI question through OpenRouter |

You can also address the bot in plain language in a direct message, by mentioning it, or by starting a server message with `Neuron`. For example: `Neuron, add a task to review my notes` or `Neuron, remind me in 30 minutes to take a break`. Natural language requests use OpenRouter to identify the action; the bot then runs its existing command handler.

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
* **MongoDB** — Database
* **Mongoose** — MongoDB object modeling
* **Joi** — Input validation
* **date-fns** — Date and time handling
* **node-cron** — Background reminder scheduling
* **dotenv** — Environment variable management

##  Project Structure

```text
src/
├── commands/
│   ├── assignment.command.js
│   ├── help.command.js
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
PORT=3000
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/auto
```

`PORT` is optional and defaults to `3000`.
`OPENROUTER_API_KEY` is required for `!ask`. `OPENROUTER_MODEL` is optional and defaults to OpenRouter Auto; set it to a model slug from the [OpenRouter model catalog](https://openrouter.ai/models) to choose a specific model.

### 4. Start the backend

```bash
npm start
```

The backend serves the page from `public/` and starts the Discord bot in the same
process. It starts both without waiting for MongoDB; database connection errors
are reported in the console.

With the required environment variables configured, you should see messages
similar to:

```text
🌐 HTTP server running on port 3000
✅ Database connected successfully!
✅ Logged in as Neuron
⏰ Reminder scheduler started.
```

##  Architecture

Neuron follows a simple layered structure that separates different responsibilities:

```text
Discord Message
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
