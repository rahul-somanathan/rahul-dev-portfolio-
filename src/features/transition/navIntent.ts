// src/features/transition/navIntent.ts
type NavIntent = {
  from: "hero" | "other";
  anchorId?: string;
  at?: number; // epoch ms
};

const KEY = "__nav_intent__";

export function setNavIntent(intent: NavIntent) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...intent, at: Date.now() }));
  } catch {}
}

export function getNavIntent(): NavIntent | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw) as NavIntent;
    // ignore stale intents older than 8s
    if (!obj.at || Date.now() - obj.at > 8000) return null;
    return obj;
  } catch {
    return null;
  }
}

export function clearNavIntent() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
}
