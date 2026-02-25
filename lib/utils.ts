import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateDynamicPrice(basePrice: number, surgeMultiplier: number): number {
  return Math.round(basePrice * surgeMultiplier * 100) / 100;
}

export function getSurgeReason(multiplier: number): string {
  if (multiplier >= 1.5) return "High demand — price will return to normal soon";
  if (multiplier >= 1.2) return "Moderate surge — limited spots available";
  return "Normal pricing";
}

export function getSurgeColor(multiplier: number): string {
  if (multiplier >= 1.5) return "#ef4444";
  if (multiplier >= 1.2) return "#f59e0b";
  return "#10b981";
}

export function getRealtimeSurge(): { multiplier: number; activeUsers: number; spotsLeft: number } {
  const hour = new Date().getHours();
  const isPeakHour = (hour >= 9 && hour <= 12) || (hour >= 18 && hour <= 22);
  const multiplier = isPeakHour ? 1.0 + (Math.random() * 0.35) : 1.0 + (Math.random() * 0.12);
  return {
    multiplier: Math.round(multiplier * 100) / 100,
    activeUsers: Math.floor(Math.random() * 800) + 1200,
    spotsLeft: Math.floor(Math.random() * 40) + 10,
  };
}

export const PLATFORM_TOOLS = [
  {
    id: "ai-directory",
    name: "AI Tool Directory",
    description: "Discover the perfect AI tool for any task. Curated database of 500+ tools with ratings and use-case filters.",
    icon: "🔍",
    category: "Discovery",
    color: "#4f9dff",
    badge: "500+ tools",
    url: "https://placeholder.com/ai-directory",
  },
  {
    id: "prompt-library",
    name: "Prompt Library",
    description: "10,000+ battle-tested prompts for ChatGPT, Claude, Gemini, and more — searchable by task and tool.",
    icon: "📚",
    category: "Productivity",
    color: "#7c3aed",
    badge: "10K+ prompts",
    url: "https://placeholder.com/prompts",
  },
  {
    id: "color-encyclopedia",
    name: "Color Encyclopedia",
    description: "50,000+ curated colors with exact hex codes, RGB values, and usage recommendations for designers.",
    icon: "🎨",
    category: "Design",
    color: "#10b981",
    badge: "50K+ colors",
    url: "https://placeholder.com/colors",
  },
  {
    id: "style-preview",
    name: "Website Style Preview",
    description: "Visualize your website across 20+ design styles — from brutalist to luxury, minimal to maximal.",
    icon: "🖥️",
    category: "Design",
    color: "#f59e0b",
    badge: "20+ styles",
    url: "https://placeholder.com/style-preview",
  },
  {
    id: "google-ai",
    name: "Google AI Prompts",
    description: "Precision prompts engineered for Gemini, NotebookLM, Google Labs, and the entire Google AI ecosystem.",
    icon: "🔬",
    category: "Google AI",
    color: "#00d4ff",
    badge: "Google AI",
    url: "https://placeholder.com/google-ai",
  },
  {
    id: "community",
    name: "Skool Community",
    description: "Join thousands of AI learners. Courses, Q&As, weekly challenges, and direct mentor access.",
    icon: "🏫",
    category: "Community",
    color: "#ec4899",
    badge: "Beginner-friendly",
    url: "https://www.skool.com",
  },
];
