// index.js
// Main server file — starts Express and handles the POST /chat endpoint

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');

const { getHistory, addMessage } = require('./memoryStore');
const systemPrompt = require('./systemPrompt');

const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(cors());
app.use(express.json());

// Health check — just to confirm server is running
app.get('/', (req, res) => {
  res.send('Moody Chatbot is alive.');
});

// Main chat endpoint
app.post('/chat', async (req, res) => {
  const { session_id, message } = req.body;

  // Validate input
  if (!session_id || !message) {
    return res.status(400).json({ error: 'session_id and message are required.' });
  }

  // Add user message to session history
  addMessage(session_id, 'user', message);

  // Get full conversation history for this session
  const history = getHistory(session_id);

  try {
    // Call Groq API with system prompt + full conversation history
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        ...history
      ]
    });

    const reply = response.choices[0].message.content;

    // Save assistant reply to session history
    addMessage(session_id, 'assistant', reply);

    // Send reply back to user
    res.json({ reply });

  } catch (error) {
    console.error('Groq API error:', error.message);
    res.status(500).json({ error: 'Something went wrong. Try again.' });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Moody Chatbot server running on http://localhost:${PORT}`);
});