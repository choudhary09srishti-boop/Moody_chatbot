// memoryStore.js
// Stores chat history for each session in memory
// Each session is identified by a unique session ID

const sessions = new Map(); // { sessionId -> [ {role, content}, ... ] }
const MAX_MESSAGES = 20;    // How many messages to remember per session

// Get chat history for a session (creates empty history if new session)
function getHistory(sessionId) {
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, []);
  }
  return sessions.get(sessionId);
}

// Add a new message to the session history
// Automatically trims oldest messages if limit is exceeded
function addMessage(sessionId, role, content) {
  const history = getHistory(sessionId);
  history.push({ role, content });

  // Keep only the last MAX_MESSAGES messages
  if (history.length > MAX_MESSAGES) {
    history.splice(0, history.length - MAX_MESSAGES);
  }
}

module.exports = { getHistory, addMessage };