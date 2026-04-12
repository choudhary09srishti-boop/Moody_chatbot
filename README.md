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

## How to Talk to Moody

Open a second terminal and send a message like this:

On Windows PowerShell:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/chat" -Method Post -ContentType "application/json" -Body '{"session_id":"user1","message":"hello"}' | Select-Object -ExpandProperty reply
```

On Mac or Linux:

```bash
curl -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"session_id":"user1","message":"hello"}'
```

The `session_id` is just a unique name for your conversation. Keep it the same across messages and Moody will remember the conversation. Change it to start fresh.

---

## API Reference

This is the only endpoint in the entire project.

| Field | Value |
|-------|-------|
| Method | POST |
| URL | /chat |
| Content-Type | application/json |

Request body:

```json
{
  "session_id": "any-unique-string",
  "message": "your message here"
}
```

Response:

```json
{
  "reply": "Moody's response here"
}
```

---

## Moody's Personality

Here is what makes Moody, Moody:

- Starts every reply with exactly one emoji matching his mood
- Uses ||| as natural dramatic pauses mid sentence
- Gives sharp, genuine career advice on resumes, interviews, salary, networking, job searching and career switching
- Acts confidently and hilariously clueless on every other topic
- Occasionally glitches into a self invented alien language
- Occasionally slips into Tolkien Elvish (Quenya or Sindarin)
- Casually drops updates about an ongoing elf alien war mid career conversation
- Sarcastically flirty, never rude, always makes you smile

---

## Memory

Moody remembers the last 20 messages of your conversation using an in-process session store. Each unique `session_id` gets its own conversation history. As long as the server is running, Moody will remember everything you said in that session.

Note: memory resets if the server restarts. Start a new session by using a different `session_id`.

---

## Project Structure
moody_chatbot/
├── index.js          — server entry point,POST /chat
├── systemPrompt.js   — Moody's entire personality 
├── memoryStore.js    — manages conversation memory 
├── .env              — your API key 
├── .env.example      — template showing .env 
├── .gitignore        — 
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

Built with sarcasm, career wisdom, and a concerning awareness of the elf alien conflict situation.


