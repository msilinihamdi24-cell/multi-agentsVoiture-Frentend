const KEY = "auto_auth_v1";

export function saveAuth(data) {
  localStorage.setItem(KEY, JSON.stringify(data)); // {token, user}
}
export function getAuth() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
}
export function clearAuth() {
  localStorage.removeItem(KEY);
}
export function isAdmin() {
  const a = getAuth();
  return a?.user?.role === "ADMIN";
}
