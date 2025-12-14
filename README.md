# Termion CLI

> A powerful AI-first CLI that brings chat, agents, web search, code execution, and application generation directly into your terminal.

**Termion CLI** is a developer-focused command-line tool that lets you interact with AI models seamlessly from your terminal. It supports conversational chat, enhanced context via web search and URLs, code execution, and an **agent mode** capable of generating full applications.

---

## ✨ Features

* 🤖 **AI Chat in Terminal**

  * Natural conversation with AI directly from your CLI

* 🌐 **Web Search Context**

  * Enable live web search to give AI access to fresh information

* 🔗 **URL Context Injection**

  * Provide URLs as context for more accurate and grounded responses

* 🧠 **Agent Mode**

  * AI agents capable of planning, reasoning, and generating applications

* 💻 **Code Execution**

  * Execute and reason about code as part of AI workflows

* 🔐 **Secure Authentication**

  * Device flow authentication using a web-based login

---

## 🧠 AI Stack

Termion is powered by modern AI tooling:

* **Vercel AI SDK (`ai-sdk`)**
* **Google Gemini 2.5 Flash** as the underlying AI model

The Vercel AI SDK enables:

* Streaming responses
* Tool calling (web search, code execution, url context)
* Model-agnostic architecture for future extensibility

---

## 📦 Tech Stack

### CLI & Backend

* **Node.js**
* **TypeScript**
* **Express.js**
* **Prisma ORM**

### Frontend (Authentication)

* **Next.js**
* **Better Auth** (device flow authentication)

### AI

* **Vercel AI SDK**
* **Gemini 2.5 Flash**

### Database
- **PostgreSQL

---

## 🔑 Authentication

Termion uses **device flow authentication**.

```bash
termion login
```

1. A verification URL and code will be shown in your terminal
2. Open the URL in your browser
3. Authenticate via the web interface
4. Return to the terminal — you're logged in 🎉

---

## 🧾 Commands

### `termion`

Shows basic details about the CLI tool.

```bash
termion
```

---

### `termion wakeup`

Launches the main AI interaction mode with advanced capabilities:

* Agent mode
* Web search
* Code execution
* URL-based context

```bash
termion wakeup
```

---

### `termion login`

Authenticate via device flow.

```bash
termion login
```

---

### `termion logout`

Logs out the current user.

```bash
termion logout
```

---

### `termion whoami`

Displays the currently authenticated user.

```bash
termion whoami
```

---

## 🧠 Agent Mode

Agent mode allows Termion to:

* Break down tasks step-by-step
* Generate full application structures
* Write and modify code across multiple files
* Reason about dependencies and architecture

Ideal use cases:

* Bootstrapping new projects
* Rapid prototyping
* Automating repetitive development tasks

---

## 🛠 Development Setup

```bash
git clone https://github.com/dibakarghosh03/termion-cli.git
cd termion-cli

cd client
npm install
npm run dev

cd .. && cd server
npm install
npm link
npm run dev
```

### Environment Variables

* Client

```env
NEXT_PUBLIC_BACKEND_URL=
```

* Server 

```env
PORT=

DATABASE_URL=
CLIENT_URL=
BASE_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

GOOGLE_GENERATIVE_AI_API_KEY=
TERMION_MODEL=
```

---

## 📁 Project Structure

```
termion-cli/
├── client/ # Next.js application (device flow auth UI)
│ ├── src/
│ ├── public/
│ └── ...
├── server/
│ ├── prisma/ # Prisma schema & migrations
│ └── src/
│     ├── cli/ # CLI commands & handlers
│     ├── config/ # App & environment configuration
│     ├── service/ # Core business logic & services
│     ├── lib/ # Shared utilities & helpers
│     └── index.ts # Server entry point
└── README.md
```

---

## 🔒 Security

* Authentication handled via Better Auth
* Secure token storage
* No sensitive credentials stored in plaintext

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

---

If you find this project useful, consider giving it a ⭐ on GitHub!
