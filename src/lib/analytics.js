const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";
const SESSION_KEY = "green-tea-nepal:session";

function getSessionId() {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

// Fire-and-forget: analytics must never block the UI or surface errors to the visitor.
export function trackEvent(type, payload = {}) {
  try {
    fetch(`${API_BASE}/api/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, session_id: getSessionId(), ...payload }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // analytics endpoint unreachable — ignore
  }
}
