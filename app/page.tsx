"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { PLATFORM_TOOLS, getRealtimeSurge, getSurgeColor, getSurgeReason } from "@/lib/utils";

const STATS = [
  { value: "12,400+", label: "Active Members" },
  { value: "10K+", label: "Prompts Available" },
  { value: "50K+", label: "Colors Catalogued" },
  { value: "500+", label: "AI Tools Indexed" },
];

const TESTIMONIALS = [
  { name: "Marcus Chen", role: "Product Designer", text: "The color encyclopedia alone is worth 10x the price. Nothing like it exists anywhere.", avatar: "MC" },
  { name: "Priya Nair", role: "AI Consultant", text: "I've tripled my workflow speed using the prompt library. My clients think I'm a wizard.", avatar: "PN" },
  { name: "Jordan Williams", role: "Startup Founder", text: "The Google AI prompts section is insane. Finally someone built this.", avatar: "JW" },
  { name: "Aisha Okafor", role: "UX Researcher", text: "Website style preview tool saved me weeks of design exploration work.", avatar: "AO" },
  { name: "Tyler Rhodes", role: "Freelance Dev", text: "The Skool community hooked me. Absolute value. Every AI beginner needs this.", avatar: "TR" },
  { name: "Sofia Mendez", role: "Marketing Lead", text: "I recommend NeuralHub to every marketer I know. It's become essential.", avatar: "SM" },
];

export default function LandingPage() {
  const [surge, setSurge] = useState({ multiplier: 1.0, activeUsers: 1847, spotsLeft: 23 });
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setSurge(getRealtimeSurge());
    setIsVisible(true);
    const interval = setInterval(() => setSurge(getRealtimeSurge()), 60000);
    return () => clearInterval(interval);
  }, []);

  const surgeColor = getSurgeColor(surge.multiplier);
  const basePrices = [19, 49, 99];
  const dynamicPrices = basePrices.map(p => Math.round(p * surge.multiplier * 100) / 100);

  return (
    <div className="min-h-screen relative" style={{ background: "var(--bg-primary)" }}>
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{ width: 700, height: 700, top: -200, left: -200, background: "radial-gradient(circle, #4f9dff 0%, transparent 70%)", animation: "pulse-glow 6s ease-in-out infinite" }} />
        <div className="orb" style={{ width: 500, height: 500, top: 400, right: -100, background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)", animation: "pulse-glow 8s ease-in-out infinite 2s" }} />
        <div className="orb" style={{ width: 400, height: 400, bottom: 100, left: "30%", background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)", animation: "pulse-glow 7s ease-in-out infinite 4s" }} />
        <div className="grid-bg absolute inset-0 opacity-60" />
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg btn-primary flex items-center justify-center text-white font-display font-bold text-sm">N</div>
            <span className="font-display font-bold text-lg" style={{ color: "var(--text-primary)" }}>NeuralHub</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {["Tools", "Pricing", "Community", "About"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm transition-colors" style={{ color: "var(--text-secondary)" }}
                onMouseEnter={e => (e.target as HTMLElement).style.color = "var(--accent-blue)"}
                onMouseLeave={e => (e.target as HTMLElement).style.color = "var(--text-secondary)"}
              >{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth" className="btn-ghost px-4 py-2 rounded-lg text-sm">Sign In</Link>
            <Link href="/pricing" className="btn-primary px-4 py-2 rounded-lg text-sm text-white">Get Access →</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Live demand badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8" style={{ border: "1px solid rgba(79,157,255,0.2)" }}>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono" style={{ color: "var(--text-secondary)" }}>
              {surge.activeUsers.toLocaleString()} people learning AI right now
            </span>
            {surge.multiplier > 1.1 && (
              <span className="surge-badge text-xs px-2 py-0.5 rounded-full font-mono">
                {surge.multiplier.toFixed(2)}x demand
              </span>
            )}
          </div>

          <h1 className={`font-display text-5xl md:text-7xl font-800 leading-none mb-6 ${isVisible ? "animate-fade-up" : "opacity-0-init"}`} style={{ letterSpacing: "-0.03em" }}>
            The Professional
            <br />
            <span className="gradient-text">AI Education</span>
            <br />
            Platform
          </h1>

          <p className={`text-xl max-w-2xl mx-auto mb-10 ${isVisible ? "animate-fade-up delay-200" : "opacity-0-init"}`} style={{ color: "var(--text-secondary)" }}>
            One membership unlocks every tool you need to master AI — a curated tool directory, 10K+ prompts, 50K+ colors, style previews, Google AI workflows, and an expert community.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 ${isVisible ? "animate-fade-up delay-300" : "opacity-0-init"}`}>
            <Link href="/pricing" className="btn-primary px-8 py-4 rounded-xl text-white text-base w-full sm:w-auto">
              Get Full Access — From ${dynamicPrices[0]}/mo →
            </Link>
            <a href="#tools" className="btn-ghost px-8 py-4 rounded-xl text-base w-full sm:w-auto">
              Explore Tools
            </a>
          </div>

          {/* Surge pricing notice */}
          {surge.multiplier > 1.05 && (
            <div className="mt-6 inline-flex items-center gap-2 text-sm" style={{ color: surgeColor }}>
              <span>⚡</span>
              <span>High demand — only {surge.spotsLeft} spots at current pricing</span>
            </div>
          )}
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 px-6 border-y" style={{ borderColor: "var(--border)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TOOLS GRID */}
      <section id="tools" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: "var(--accent-blue)" }}>Everything in one place</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">6 Powerful Platforms</h2>
            <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Every tool connects directly to a dedicated platform built for depth and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PLATFORM_TOOLS.map((tool, i) => (
              <div key={tool.id} className="card-glow glass rounded-2xl p-6 flex flex-col gap-4 cursor-pointer"
                style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${tool.color}18`, border: `1px solid ${tool.color}30` }}>
                    {tool.icon}
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full font-mono"
                    style={{ background: `${tool.color}15`, color: tool.color, border: `1px solid ${tool.color}25` }}>
                    {tool.badge}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wide mb-1" style={{ color: "var(--text-muted)" }}>{tool.category}</div>
                  <h3 className="font-display font-bold text-lg mb-2">{tool.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{tool.description}</p>
                </div>
                <div className="mt-auto pt-2 border-t" style={{ borderColor: "var(--border)" }}>
                  <span className="text-xs font-semibold" style={{ color: tool.color }}>Access with any plan →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <div className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: "var(--accent-blue)" }}>Dynamic Pricing</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Plans That Scale With Demand</h2>
            <p className="text-lg max-w-xl mx-auto mb-3" style={{ color: "var(--text-secondary)" }}>
              Like Uber and DoorDash, pricing reflects real-time demand. Lock in your rate before it changes.
            </p>
            {surge.multiplier > 1.05 && (
              <div className="inline-flex items-center gap-2 surge-badge px-4 py-2 rounded-full text-sm">
                ⚡ Current demand: {surge.multiplier.toFixed(2)}x — {getSurgeReason(surge.multiplier)}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {[
              { name: "Starter", price: dynamicPrices[0], base: basePrices[0], features: ["AI Tool Directory", "500 Prompts/mo", "1K Colors Access", "Community Access"], color: "#8ba3c7" },
              { name: "Pro", price: dynamicPrices[1], base: basePrices[1], features: ["All 6 Platforms", "Unlimited Prompts", "Full Color Library", "Style Preview Tool", "Google AI Prompts", "Priority Support"], popular: true, color: "#4f9dff" },
              { name: "Elite", price: dynamicPrices[2], base: basePrices[2], features: ["Everything in Pro", "API Access", "Custom Integrations", "1-on-1 Coaching", "White-label Tools", "Dedicated Account"], color: "#f59e0b" },
            ].map((tier, i) => (
              <div key={i} className={`glass rounded-2xl p-6 flex flex-col ${tier.popular ? "tier-popular" : ""}`}
                style={{ position: "relative", border: tier.popular ? "1px solid rgba(79,157,255,0.3)" : "1px solid var(--border)" }}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="btn-primary text-white text-xs px-3 py-1 rounded-full">Most Popular</span>
                  </div>
                )}
                <div className="mb-6">
                  <div className="font-display font-bold text-lg mb-1" style={{ color: tier.color }}>{tier.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold">${tier.price}</span>
                    <span className="text-sm" style={{ color: "var(--text-muted)" }}>/mo</span>
                  </div>
                  {surge.multiplier > 1.05 && (
                    <div className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                      Base: ${tier.base}/mo · Current demand: {surge.multiplier.toFixed(2)}x
                    </div>
                  )}
                </div>
                <ul className="space-y-2 flex-1 mb-6">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                      <span style={{ color: tier.color }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/pricing" className={`w-full text-center py-3 rounded-xl font-display font-semibold text-sm transition-all ${tier.popular ? "btn-primary text-white" : "btn-ghost"}`}>
                  {tier.popular ? "Start Learning Now →" : "Get Started"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6 overflow-hidden" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">What Members Are Saying</h2>
            <p style={{ color: "var(--text-secondary)" }}>From designers to developers to founders — NeuralHub works.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="glass rounded-xl p-5 card-glow">
                <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--text-secondary)" }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-display text-white"
                    style={{ background: "var(--gradient-primary)" }}>{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold font-display">{t.name}</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-12" style={{ border: "1px solid rgba(79,157,255,0.15)" }}>
            <div className="text-4xl mb-4">🚀</div>
            <h2 className="font-display text-4xl font-bold mb-4">Ready to Master AI?</h2>
            <p className="text-lg mb-8" style={{ color: "var(--text-secondary)" }}>
              Join 12,400+ members who've unlocked their AI potential. Payment required for access — all tools, all the time.
            </p>
            <Link href="/pricing" className="btn-primary px-10 py-4 rounded-xl text-white text-base inline-block">
              Choose Your Plan →
            </Link>
            <div className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>
              Cancel anytime · Instant access · 7-day money-back guarantee
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg btn-primary flex items-center justify-center text-white font-display font-bold text-xs">N</div>
            <span className="font-display font-bold" style={{ color: "var(--text-primary)" }}>NeuralHub</span>
          </div>
          <div className="flex items-center gap-6 text-sm" style={{ color: "var(--text-muted)" }}>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
          <div className="text-sm" style={{ color: "var(--text-muted)" }}>
            © 2025 NeuralHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
