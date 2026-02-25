"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { getRealtimeSurge, getSurgeColor, getSurgeReason } from "@/lib/utils";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    basePrice: 19,
    description: "Perfect for AI beginners exploring the ecosystem",
    color: "#8ba3c7",
    features: [
      { text: "AI Tool Directory", included: true },
      { text: "500 Prompt Searches/month", included: true },
      { text: "1,000 Color Swatches", included: true },
      { text: "Skool Community Access", included: true },
      { text: "Style Preview (3 styles)", included: true },
      { text: "Google AI Prompts", included: false },
      { text: "Unlimited Prompts", included: false },
      { text: "Full Color Library (50K+)", included: false },
      { text: "Save & Sync Collections", included: false },
      { text: "API Access", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    basePrice: 49,
    description: "For professionals who live and breathe AI workflows",
    color: "#4f9dff",
    popular: true,
    features: [
      { text: "All 6 Platforms Unlocked", included: true },
      { text: "Unlimited Prompt Library", included: true },
      { text: "Full Color Library (50K+)", included: true },
      { text: "All 20+ Style Previews", included: true },
      { text: "Google AI Prompt Suite", included: true },
      { text: "Skool Community — Pro Tier", included: true },
      { text: "Save & Sync Collections", included: true },
      { text: "Priority Support (24hr)", included: true },
      { text: "API Access", included: false },
      { text: "1-on-1 Coaching", included: false },
    ],
  },
  {
    id: "elite",
    name: "Elite",
    basePrice: 99,
    description: "For power users, agencies, and AI-first businesses",
    color: "#f59e0b",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "API Access (all tools)", included: true },
      { text: "Custom Integrations", included: true },
      { text: "1-on-1 Monthly Coaching", included: true },
      { text: "White-label Tools", included: true },
      { text: "Team Seats (up to 5)", included: true },
      { text: "Dedicated Account Manager", included: true },
      { text: "Early Access Features", included: true },
      { text: "Custom Prompt Packs", included: true },
      { text: "SLA Guarantee", included: true },
    ],
  },
];

export default function PricingPage() {
  const [surge, setSurge] = useState({ multiplier: 1.0, activeUsers: 1847, spotsLeft: 23 });
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [countdown, setCountdown] = useState(900);

  useEffect(() => {
    setSurge(getRealtimeSurge());
    const surgeInterval = setInterval(() => setSurge(getRealtimeSurge()), 60000);
    const countdownInterval = setInterval(() => setCountdown(c => c > 0 ? c - 1 : 0), 1000);
    return () => { clearInterval(surgeInterval); clearInterval(countdownInterval); };
  }, []);

  const surgeColor = getSurgeColor(surge.multiplier);

  const getPrice = (base: number) => {
    const surgePrice = Math.round(base * surge.multiplier * 100) / 100;
    if (billingCycle === "annual") return Math.round(surgePrice * 0.83 * 100) / 100;
    return surgePrice;
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-primary)" }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{ width: 600, height: 600, top: -100, right: -100, background: "radial-gradient(circle, #4f9dff 0%, transparent 70%)", animation: "pulse-glow 7s ease-in-out infinite" }} />
        <div className="grid-bg absolute inset-0 opacity-50" />
      </div>

      <nav className="sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg btn-primary flex items-center justify-center text-white font-display font-bold text-sm">N</div>
            <span className="font-display font-bold text-lg">NeuralHub</span>
          </Link>
          <Link href="/auth" className="btn-ghost px-4 py-2 rounded-lg text-sm">Sign In</Link>
        </div>
      </nav>

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-8">
          <div className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: "var(--accent-blue)" }}>Dynamic Pricing Model</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-4" style={{ letterSpacing: "-0.02em" }}>Choose Your Plan</h1>
          <p className="text-xl mb-8 max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Pricing adjusts with real-time demand — like Uber, DoorDash, and Google One. Lock in your rate before it changes.
          </p>

          <div className="inline-flex flex-col items-center glass rounded-2xl px-8 py-4 gap-3" style={{ border: `1px solid ${surgeColor}30` }}>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#10b981" }} />
                <span style={{ color: "var(--text-secondary)" }}>{surge.activeUsers.toLocaleString()} active users</span>
              </div>
              <span style={{ color: "var(--border-accent)" }}>|</span>
              <span style={{ color: surgeColor }}>⚡ {surge.multiplier.toFixed(2)}x demand</span>
              <span style={{ color: "var(--border-accent)" }}>|</span>
              <span style={{ color: "var(--text-muted)" }}>{surge.spotsLeft} spots at this price</span>
            </div>
            <div className="w-64 h-1.5 rounded-full" style={{ background: "var(--border)" }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(((surge.multiplier - 1) / 0.5) * 100, 100)}%`, background: surgeColor }} />
            </div>
            <div className="text-xs" style={{ color: "var(--text-muted)" }}>{getSurgeReason(surge.multiplier)}</div>
          </div>

          {surge.multiplier > 1.05 && countdown > 0 && (
            <div className="mt-4 text-sm font-mono" style={{ color: "#f59e0b" }}>
              ⏱ Price lock expires in: {formatTime(countdown)}
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          {(["monthly", "annual"] as const).map(cycle => (
            <button key={cycle} onClick={() => setBillingCycle(cycle)}
              className={`px-5 py-2 rounded-lg text-sm font-display font-semibold transition-all flex items-center gap-2 ${billingCycle === cycle ? "btn-primary text-white" : "btn-ghost"}`}>
              {cycle === "monthly" ? "Monthly" : "Annual"}
              {cycle === "annual" && (
                <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(16,185,129,0.15)", color: "#10b981" }}>Save 17%</span>
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan) => {
            const price = getPrice(plan.basePrice);
            return (
              <div key={plan.id}
                className={`glass rounded-3xl p-8 flex flex-col relative card-glow ${plan.popular ? "tier-popular" : ""}`}
                style={{ border: plan.popular ? `1px solid ${plan.color}40` : "1px solid var(--border)" }}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="btn-primary text-white text-xs px-4 py-1.5 rounded-full font-display font-bold">✦ Most Popular</div>
                  </div>
                )}
                <div className="mb-6">
                  <div className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: plan.color }}>{plan.name}</div>
                  <div className="flex items-end gap-2 mb-2">
                    <span className="font-display text-5xl font-bold">${price}</span>
                    <span className="pb-1.5 text-sm" style={{ color: "var(--text-muted)" }}>/{billingCycle === "annual" ? "mo, billed annually" : "month"}</span>
                  </div>
                  {surge.multiplier > 1.05 && (
                    <div className="text-xs font-mono" style={{ color: surgeColor }}>
                      ↑ includes {((surge.multiplier - 1) * 100).toFixed(0)}% demand surge from ${plan.basePrice} base
                    </div>
                  )}
                  <p className="text-sm mt-3" style={{ color: "var(--text-secondary)" }}>{plan.description}</p>
                </div>
                <Link href={`/auth?plan=${plan.id}`}
                  className={`w-full text-center py-3.5 rounded-xl font-display font-bold text-sm mb-6 block transition-all ${plan.popular ? "btn-primary text-white" : "btn-ghost"}`}>
                  {plan.popular ? "Get Pro Access Now →" : `Start ${plan.name}`}
                </Link>
                <div className="flex-1">
                  <div className="text-xs font-mono uppercase tracking-wide mb-3" style={{ color: "var(--text-muted)" }}>What's included</div>
                  <ul className="space-y-2.5">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm">
                        <span className="w-4 flex-shrink-0 text-center">
                          {f.included ? <span style={{ color: plan.color }}>✓</span> : <span style={{ color: "var(--text-muted)" }}>—</span>}
                        </span>
                        <span style={{ color: f.included ? "var(--text-secondary)" : "var(--text-muted)" }}>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "🔒", title: "Secure Payment", body: "256-bit SSL encryption. Cards processed by Stripe. We never store payment details." },
            { icon: "↩️", title: "7-Day Guarantee", body: "Not satisfied within 7 days? Full refund, no questions asked." },
            { icon: "⚡", title: "Instant Access", body: "Your account activates immediately after payment. No manual approval needed." },
          ].map((item, i) => (
            <div key={i} className="glass rounded-2xl p-5 flex gap-4">
              <div className="text-2xl">{item.icon}</div>
              <div>
                <div className="font-display font-semibold mb-1">{item.title}</div>
                <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{item.body}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 glass rounded-2xl p-6 flex items-start gap-4" style={{ border: "1px solid rgba(245,158,11,0.2)" }}>
          <div className="text-2xl flex-shrink-0">⚠️</div>
          <div>
            <div className="font-display font-semibold mb-1" style={{ color: "#f59e0b" }}>Payment Required for Access</div>
            <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
              NeuralHub is a fully gated platform. Like Abacus AI, your account is only accessible with an active subscription. If your subscription lapses, access is automatically suspended until renewal. This ensures we maintain the quality and performance of all tools for paying members.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
