// memoryStore.js
// Base memory: in-process Map (resets on server restart)
// Bonus long-term memory: JSON file on disk (survives server restarts)

const fs = require('fs');
const path = require('path');

const MAX_MESSAGES = 20;
const MEMORY_FILE = path.join(__dirname, 'memory.json');

// Load memory from disk safely
function loadMemory() {
  try {
    const data = fs.readFileSync(MEMORY_FILE, 'utf-8');
    const parsed = JSON.parse(data);
    return new Map(Object.entries(parsed));
  } catch (err) {
    // File does not exist yet or is corrupted — start fresh
    return new Map();
  }
}

// Save memory to disk safely
function saveMemory(sessions) {
  try {
    const obj = {};
    sessions.forEach((value, key) => {
      obj[key] = value;
    });
    fs.writeFileSync(MEMORY_FILE, JSON.stringify(obj, null, 2), 'utf-8');
  } catch (err) {
    console.error('Memory save failed:', err.message);
  }
}

// Load on startup
const sessions = loadMemory();

function getHistory(sessionId) {
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, []);
  }
  return sessions.get(sessionId);
}

function addMessage(sessionId, role, content) {
  const history = getHistory(sessionId);
  history.push({ role, content });

  if (history.length > MAX_MESSAGES) {
    history.splice(0, history.length - MAX_MESSAGES);
  }

  // Save to disk after every message
  saveMemory(sessions);
}

module.exports = { getHistory, addMessage };