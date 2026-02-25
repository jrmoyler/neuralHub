"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getStoredUser, clearUser, isSubscriptionActive, PLAN_COLORS, PLAN_NAMES } from "@/lib/auth";
import type { User } from "@/lib/auth";
import { PLATFORM_TOOLS } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Dashboard", icon: "◈" },
  { id: "tools", label: "My Tools", icon: "⬡" },
  { id: "saved", label: "Saved Items", icon: "♦" },
  { id: "activity", label: "Activity", icon: "◎" },
  { id: "settings", label: "Settings", icon: "⊙" },
];

const RECENT_ACTIVITY = [
  { action: "Saved a color", detail: "#FF6B6B — Coral Red", time: "2h ago", icon: "🎨" },
  { action: "Copied a prompt", detail: "ChatGPT — Content Writing", time: "4h ago", icon: "📋" },
  { action: "Launched Style Preview", detail: "Viewed 'Brutalist' theme", time: "Yesterday", icon: "🖥️" },
  { action: "Saved a prompt", detail: "Gemini — Data Analysis", time: "2 days ago", icon: "📚" },
  { action: "Explored AI tools", detail: "Found 3 new tools", time: "3 days ago", icon: "🔍" },
];

const QUICK_STATS = [
  { label: "Prompts Saved", value: "47", trend: "+12 this week", color: "#7c3aed" },
  { label: "Colors Saved", value: "128", trend: "+23 this week", color: "#10b981" },
  { label: "Tools Visited", value: "6", trend: "All 6 unlocked", color: "#4f9dff" },
  { label: "Days Active", value: "14", trend: "On a streak 🔥", color: "#f59e0b" },
];

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [activeNav, setActiveNav] = useState("home");
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored || !isSubscriptionActive(stored)) {
      router.push("/auth?mode=signin&reason=expired");
      return;
    }
    setUser(stored);
    setLoading(false);
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, [router]);

  const handleSignOut = () => {
    clearUser();
    router.push("/");
  };

  const getGreeting = () => {
    const h = currentTime.getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-primary)" }}>
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: "var(--accent-blue)", borderTopColor: "transparent" }} />
          <div className="text-sm" style={{ color: "var(--text-muted)" }}>Verifying access...</div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const planColor = PLAN_COLORS[user.plan];
  const planName = PLAN_NAMES[user.plan];
  const daysLeft = Math.floor((new Date(user.planExpires).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg-primary)" }}>
      {/* SIDEBAR */}
      <aside className="w-64 flex-shrink-0 glass border-r flex flex-col" style={{ borderColor: "var(--border)", position: "sticky", top: 0, height: "100vh" }}>
        {/* Logo */}
        <div className="px-6 py-5 border-b flex items-center gap-3" style={{ borderColor: "var(--border)" }}>
          <div className="w-8 h-8 rounded-lg btn-primary flex items-center justify-center text-white font-display font-bold text-sm">N</div>
          <span className="font-display font-bold text-lg">NeuralHub</span>
        </div>

        {/* User card */}
        <div className="px-4 py-4 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="rounded-xl p-3" style={{ background: `${planColor}10`, border: `1px solid ${planColor}25` }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold font-display text-white text-sm"
                style={{ background: "var(--gradient-primary)" }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold font-display truncate">{user.name}</div>
                <div className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{user.email}</div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs px-2 py-0.5 rounded-full font-mono font-bold" style={{ background: `${planColor}20`, color: planColor }}>
                {planName}
              </span>
              <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{daysLeft}d left</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-3 space-y-1">
          {NAV_ITEMS.map(item => (
            <button key={item.id} onClick={() => setActiveNav(item.id)}
              className={`sidebar-item w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 text-sm ${activeNav === item.id ? "active" : ""}`}
              style={{ color: activeNav === item.id ? "var(--accent-blue)" : "var(--text-secondary)" }}>
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Upgrade CTA (for non-elite) */}
        {user.plan !== "elite" && (
          <div className="px-4 pb-4">
            <div className="rounded-xl p-4" style={{ background: "linear-gradient(135deg, rgba(79,157,255,0.1) 0%, rgba(124,58,237,0.1) 100%)", border: "1px solid rgba(79,157,255,0.2)" }}>
              <div className="text-xs font-mono uppercase tracking-wide mb-1" style={{ color: "var(--accent-blue)" }}>Upgrade Available</div>
              <div className="text-xs mb-2" style={{ color: "var(--text-secondary)" }}>Unlock API access, coaching, and team seats</div>
              <Link href="/pricing" className="btn-primary text-white text-xs px-3 py-1.5 rounded-lg w-full block text-center font-display font-semibold">
                Upgrade Plan
              </Link>
            </div>
          </div>
        )}

        {/* Sign out */}
        <div className="px-4 pb-5">
          <button onClick={handleSignOut} className="w-full text-left px-3 py-2 rounded-xl text-sm transition-colors" style={{ color: "var(--text-muted)" }}
            onMouseEnter={e => (e.target as HTMLElement).style.color = "#ef4444"}
            onMouseLeave={e => (e.target as HTMLElement).style.color = "var(--text-muted)"}>
            ← Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 glass px-8 py-4 flex items-center justify-between border-b" style={{ borderColor: "var(--border)" }}>
          <div>
            <div className="font-display font-bold text-lg">{getGreeting()}, {user.name.split(" ")[0]} 👋</div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>
              {currentTime.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs font-mono hidden md:block" style={{ color: "var(--text-muted)" }}>
              Subscription active · {daysLeft} days remaining
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold font-display text-white text-sm"
              style={{ background: "var(--gradient-primary)" }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        <div className="px-8 py-8 max-w-6xl">
          {activeNav === "home" && <HomeTab user={user} planColor={planColor} planName={planName} />}
          {activeNav === "tools" && <ToolsTab user={user} />}
          {activeNav === "saved" && <SavedTab />}
          {activeNav === "activity" && <ActivityTab />}
          {activeNav === "settings" && <SettingsTab user={user} planColor={planColor} planName={planName} daysLeft={daysLeft} />}
        </div>
      </main>
    </div>
  );
}

function HomeTab({ user, planColor, planName }: { user: User; planColor: string; planName: string }) {
  return (
    <div className="space-y-8">
      {/* Quick stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {QUICK_STATS.map((stat, i) => (
          <div key={i} className="glass rounded-2xl p-5 card-glow" style={{ border: "1px solid var(--border)" }}>
            <div className="font-display text-3xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-sm font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{stat.label}</div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>{stat.trend}</div>
          </div>
        ))}
      </div>

      {/* Platform tools */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-xl">Your Platforms</h2>
          <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>Click to launch →</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLATFORM_TOOLS.map((tool) => (
            <a key={tool.id} href={tool.url} target="_blank" rel="noopener noreferrer"
              className="glass rounded-2xl p-5 flex gap-4 card-glow group cursor-pointer" style={{ border: "1px solid var(--border)", textDecoration: "none" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: `${tool.color}18`, border: `1px solid ${tool.color}30` }}>
                {tool.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-semibold text-sm mb-0.5 group-hover:text-white transition-colors" style={{ color: "var(--text-primary)" }}>{tool.name}</div>
                <div className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{tool.description.slice(0, 60)}...</div>
              </div>
              <div className="flex-shrink-0 text-xs self-start mt-1" style={{ color: tool.color }}>↗</div>
            </a>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div>
        <h2 className="font-display font-bold text-xl mb-5">Recent Activity</h2>
        <div className="glass rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
          {RECENT_ACTIVITY.map((item, i) => (
            <div key={i} className="flex items-center gap-4 px-6 py-4 transition-colors"
              style={{ borderBottom: i < RECENT_ACTIVITY.length - 1 ? "1px solid var(--border)" : "none" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: "var(--bg-card-hover)" }}>
                {item.icon}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{item.action}</div>
                <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{item.detail}</div>
              </div>
              <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ToolsTab({ user }: { user: User }) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-display font-bold text-2xl mb-2">Your Platforms</h2>
        <p style={{ color: "var(--text-secondary)" }}>All tools open directly in their dedicated platforms. Your progress and saves sync here.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PLATFORM_TOOLS.map((tool) => (
          <div key={tool.id} className="glass rounded-2xl overflow-hidden card-glow" style={{ border: "1px solid var(--border)" }}>
            <div className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${tool.color}18`, border: `1px solid ${tool.color}30` }}>
                  {tool.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold">{tool.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: `${tool.color}15`, color: tool.color, border: `1px solid ${tool.color}25` }}>
                      {tool.badge}
                    </span>
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>{tool.category}</div>
                </div>
              </div>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: "var(--text-secondary)" }}>{tool.description}</p>
              <a href={tool.url} target="_blank" rel="noopener noreferrer"
                className="btn-primary text-white text-sm px-4 py-2.5 rounded-xl inline-flex items-center gap-2 font-display font-semibold">
                Launch {tool.name} ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SAVED_PROMPTS = [
  { title: "YouTube Script Outline", platform: "ChatGPT", category: "Content", saved: "2h ago" },
  { title: "Data Analysis Assistant", platform: "Gemini", category: "Analytics", saved: "Yesterday" },
  { title: "Brand Voice Generator", platform: "Claude", category: "Marketing", saved: "3d ago" },
  { title: "Code Review Expert", platform: "GPT-4", category: "Development", saved: "5d ago" },
];

const SAVED_COLORS = [
  { name: "Midnight Cobalt", hex: "#1a2456", category: "Blues" },
  { name: "Coral Flame", hex: "#FF6B6B", category: "Reds" },
  { name: "Sage Mist", hex: "#7aab8a", category: "Greens" },
  { name: "Gold Harvest", hex: "#f5a623", category: "Yellows" },
  { name: "Deep Plum", hex: "#5B2C6F", category: "Purples" },
  { name: "Arctic White", hex: "#f8f9ff", category: "Whites" },
];

function SavedTab() {
  const [view, setView] = useState<"prompts" | "colors">("prompts");
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-bold text-2xl">Saved Items</h2>
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
          {(["prompts", "colors"] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm font-display font-semibold transition-all capitalize ${view === v ? "btn-primary text-white" : ""}`}
              style={view !== v ? { color: "var(--text-muted)" } : {}}>
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === "prompts" && (
        <div className="space-y-3">
          {SAVED_PROMPTS.map((p, i) => (
            <div key={i} className="glass rounded-2xl p-4 flex items-center gap-4 card-glow" style={{ border: "1px solid var(--border)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold font-display text-white"
                style={{ background: "var(--gradient-primary)" }}>P</div>
              <div className="flex-1">
                <div className="font-display font-semibold text-sm">{p.title}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{p.platform} · {p.category}</div>
              </div>
              <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>{p.saved}</div>
              <button className="text-xs px-3 py-1.5 rounded-lg font-display" style={{ background: "rgba(79,157,255,0.1)", color: "var(--accent-blue)" }}>Copy</button>
            </div>
          ))}
        </div>
      )}

      {view === "colors" && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SAVED_COLORS.map((c, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden card-glow" style={{ border: "1px solid var(--border)" }}>
              <div className="h-24 w-full" style={{ background: c.hex }} />
              <div className="p-3">
                <div className="font-display font-semibold text-xs mb-1">{c.name}</div>
                <div className="font-mono text-xs mb-1" style={{ color: "var(--accent-blue)" }}>{c.hex}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{c.category}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ActivityTab() {
  const ALL_ACTIVITY = [
    ...RECENT_ACTIVITY,
    { action: "Accessed Color Encyclopedia", detail: "Browsed Blues section", time: "4 days ago", icon: "🎨" },
    { action: "Completed style comparison", detail: "Minimal vs Brutalist preview", time: "5 days ago", icon: "🖥️" },
    { action: "Joined NeuralHub", detail: "Account created — Pro plan", time: "14 days ago", icon: "🎉" },
  ];
  return (
    <div>
      <h2 className="font-display font-bold text-2xl mb-6">Activity Log</h2>
      <div className="glass rounded-2xl overflow-hidden" style={{ border: "1px solid var(--border)" }}>
        {ALL_ACTIVITY.map((item, i) => (
          <div key={i} className="flex items-center gap-4 px-6 py-4 transition-colors"
            style={{ borderBottom: i < ALL_ACTIVITY.length - 1 ? "1px solid var(--border)" : "none" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "transparent"}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0" style={{ background: "var(--bg-card-hover)" }}>
              {item.icon}
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold">{item.action}</div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{item.detail}</div>
            </div>
            <div className="text-xs font-mono flex-shrink-0" style={{ color: "var(--text-muted)" }}>{item.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab({ user, planColor, planName, daysLeft }: { user: User; planColor: string; planName: string; daysLeft: number }) {
  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="font-display font-bold text-2xl">Account Settings</h2>

      {/* Profile */}
      <div className="glass rounded-2xl p-6" style={{ border: "1px solid var(--border)" }}>
        <h3 className="font-display font-semibold mb-4">Profile Information</h3>
        <div className="space-y-4">
          {[
            { label: "Full Name", value: user.name },
            { label: "Email", value: user.email },
          ].map(field => (
            <div key={field.label}>
              <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>{field.label}</label>
              <input defaultValue={field.value} className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
            </div>
          ))}
          <button className="btn-primary text-white text-sm px-5 py-2.5 rounded-xl font-display font-semibold">Save Changes</button>
        </div>
      </div>

      {/* Subscription */}
      <div className="glass rounded-2xl p-6" style={{ border: `1px solid ${planColor}30` }}>
        <h3 className="font-display font-semibold mb-4">Subscription</h3>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-display font-bold text-lg">{planName} Plan</span>
              <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: `${planColor}15`, color: planColor }}>Active</span>
            </div>
            <div className="text-sm" style={{ color: "var(--text-secondary)" }}>Renews in {daysLeft} days</div>
          </div>
          <Link href="/pricing" className="btn-primary text-white text-sm px-4 py-2 rounded-lg font-display font-semibold">
            Manage Plan
          </Link>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((30 - daysLeft) / 30) * 100}%` }} />
        </div>
        <div className="flex justify-between text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          <span>Billing cycle: Monthly</span>
          <span>{daysLeft} days remaining</span>
        </div>
      </div>

      {/* Danger zone */}
      <div className="glass rounded-2xl p-6" style={{ border: "1px solid rgba(239,68,68,0.2)" }}>
        <h3 className="font-display font-semibold mb-2" style={{ color: "#ef4444" }}>Danger Zone</h3>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Cancelling your subscription will immediately revoke all platform access.</p>
        <button className="text-sm px-4 py-2 rounded-lg font-display font-semibold transition-all"
          style={{ background: "rgba(239,68,68,0.08)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}>
          Cancel Subscription
        </button>
      </div>
    </div>
  );
}

function getSurgeReason(m: number) {
  if (m >= 1.5) return "High demand";
  if (m >= 1.2) return "Moderate surge";
  return "Normal";
}
