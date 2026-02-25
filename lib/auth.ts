// Simple auth state management (in production, use NextAuth or Supabase)
export interface User {
  id: string;
  email: string;
  name: string;
  plan: "starter" | "pro" | "elite";
  planExpires: Date;
  avatar?: string;
  savedPrompts: string[];
  savedColors: string[];
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Stored in localStorage for demo — replace with real auth in production
export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem("neuralstack_user");
    if (!data) return null;
    const user = JSON.parse(data);
    user.planExpires = new Date(user.planExpires);
    user.createdAt = new Date(user.createdAt);
    return user;
  } catch {
    return null;
  }
}

export function storeUser(user: User): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("neuralstack_user", JSON.stringify(user));
}

export function clearUser(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("neuralstack_user");
}

export function isSubscriptionActive(user: User): boolean {
  return new Date() < new Date(user.planExpires);
}

export const PLAN_NAMES = {
  starter: "Starter",
  pro: "Pro",
  elite: "Elite",
};

export const PLAN_COLORS = {
  starter: "#8ba3c7",
  pro: "#4f9dff",
  elite: "#f59e0b",
};
