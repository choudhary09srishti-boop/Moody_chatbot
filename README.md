# Moody Chatbot 🤖

A backend-only Node.js chatbot server with a single POST endpoint. Moody is a sarcastic, sharp career advisor who is brilliant at career advice and spectacularly clueless about everything else. He also casually updates you about an ongoing war between elves and aliens.

---

## What You Need Before Starting

Make sure these are installed on your computer before anything else.

- Node.js — download from nodejs.org (click the LTS version)
- Git — download from git-scm.com
- A code editor — we recommend VS Code
- A free Groq API key — sign up at console.groq.com, go to API Keys, create one and copy it

---

## Getting Started

Follow these steps exactly in order:

### Step 1 — Clone the project

```bash
git clone https://github.com/choudhary09srishti-boop/Moody_chatbot.git
cd Moody_chatbot
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Create your environment file
Create a new file called `.env` in the root folder and paste this inside:

Replace `paste_your_groq_api_key_here` with your actual Groq API key. This file is private and will never be uploaded to GitHub.

### Step 4 — Start the server

```bash
npm run dev
```

You should see: `Moody Chatbot server running on http://localhost:3000`

That means Moody is alive and ready.

---
## Testing with Postman

*Postman is a free tool that lets you send requests to your server without writing any code.*

### Step 1 — Open Postman and create a new request

- Click **New** → **HTTP Request**

### Step 2 — Set up the request

- Set the method to **POST**
- Enter the URL: `http://localhost:3000/chat`

### Step 3 — Set the request body

- Click the **Body** tab
- Select **raw**
- Select **JSON** from the dropdown on the right
- Paste this:

```json
{
  "session_id": "user1",
  "message": "hello"
}
```

### Step 4 — Send the request

- Click the blue **Send** button
- You will see Moody's reply in the response section below

### Step 5 — Continue the conversation

*Keep the same* `session_id` *to continue the conversation. Moody will remember what you said. Change* `session_id` *to start a fresh conversation.*
```json
{
  "session_id": "user1",
  "message": "help me with my resume"
}
```

### Expected response format

```json
{
  "reply": "Moody's response here"
}
```

### Edge cases to test

*Try these to see how Moody handles bad requests:*

- Missing `session_id` or `message` → returns `400` error
- Server error → returns `500` error with a message
## API Reference

| Field | Value |
|-------|-------|
| Method | POST |
| URL | /chat |
| Content-Type | application/json |

**Request body:**

```json
{
  "session_id": "any-unique-string",
  "message": "your message here"
}
```

**Response:**

```json
{
  "reply": "Moody's response here"
}
```

---

## How the System Prompt is Structured and Why

*This is the most important part of the project. Here is how Moody's personality was built.*

### The approach — character, not checklist

*The system prompt is written as a character description, not a list of rules. This was a deliberate decision. When you give an LLM a numbered list of rules, it follows them mechanically and the output feels robotic. When you describe a character with a voice, a personality, and a way of being — the model inhabits that character and the output feels alive.*

*Moody is introduced as a person first — sarcastic, warm, sharp, slightly unhinged — before any behavioral rules are mentioned. Every rule that follows is framed as a natural extension of who Moody is, not an instruction being obeyed.*

### The six personality rules and how they are handled

**Break character |||**
*Described as Moody's natural rhythm — like breath, like a dramatic beat. The prompt says "this is how you talk" not "insert ||| at pauses". This makes it feel organic.*

**One emoji per reply**
*Framed as Moody's mood showing through, not a formatting rule. The emoji reflects his emotional state in that moment — smug, deadpan, excited — not the topic being discussed.*

**Career genius vs goldfish mode**
*Written as a personality split — something shifts in Moody when careers come up. Outside careers, the confusion is described as committed and confident, starting strong then falling apart mid sentence. The contrast is intentional and stark.*

**Alien glitch**
*Described as a system glitch, not a scheduled behavior. The prompt says it should feel like a surprise every time. Moody's alien language uses invented words — Zrxkl, Vorath, Kleezan, Mxpht — that are consistent enough to feel like a real language.*

**Elvish moment**
*Same approach as the alien glitch — rare, brief, no explanation given. Uses actual Tolkien Quenya and Sindarin so it feels authentic.*

**Elf alien war**
*Treated as background noise Moody casually drops mid sentence during career conversations — like mentioning traffic. Never at the end of a reply. Always deadpan. Always brief.*

---

## Memory

*Moody remembers the last 20 messages of your conversation using an in-process session store built with a JavaScript Map.*

*Each unique* `session_id` *gets its own conversation history. The full history is sent to the LLM with every request so Moody always has context of what was said.*

*Note: memory resets if the server restarts. Use the same* `session_id` *within a session to keep the conversation going.*

---

## Project Structure
moody_chatbot/
├── index.js          — server entry point, handles POST /chat
├── systemPrompt.js   — Moody's entire personality lives here
├── memoryStore.js    — manages conversation memory per session
├── .env              — your API key (never shared, never committed)
├── .env.example      — template showing what .env should look like
├── .gitignore        — keeps .env and node_modules off GitHub
├── package.json      — project dependencies and scripts
└── README.md         — you are here

---

## Available Scripts

```bash
npm run dev    # start server with auto restart on file save
npm start      # start server normally
npm run push   # commit and push everything to GitHub in one command
```

---

*Built with sarcasm, career wisdom, and a concerning awareness of the elf alien conflict situation.*
