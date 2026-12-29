import { isAxiosError } from "axios";
import type { User } from "../Interfaces/api.interface";

// Get a readable error message from any error
export function getErrorMessage(err: unknown): string {
  if (isAxiosError(err)) {
    return err.response?.data?.message ?? "Something went wrong, please try again";
  }
  return "Something went wrong, please try again";
}

// ---- token + user are saved in the browser (localStorage) ----
export function saveAuth(token: string, user?: User) {
  localStorage.setItem("token", token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
}

export function saveUser(user: User) {
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getCurrentUser(): User | null {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

// The API may return the list directly (data = [...]) or inside an object (data = { posts: [...] }).
// This function handles both, so the app does not crash if the shape is a little different.
export function pickList<T>(data: unknown, key: string): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === "object") {
    const value = (data as Record<string, unknown>)[key];
    if (Array.isArray(value)) return value as T[];
  }
  return [];
}

// Same idea for one item: data = { post: {...} } or data = {...}
export function pickItem<T>(data: unknown, key: string): T {
  if (data && typeof data === "object" && key in data) {
    return (data as Record<string, unknown>)[key] as T;
  }
  return data as T;
}

// "5m ago", "3h ago", "2d ago", or the date for older posts
export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";

  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;

  return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}
