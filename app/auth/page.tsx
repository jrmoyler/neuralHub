"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { storeUser } from "@/lib/auth";

function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const planParam = params.get("plan") || "pro";
  const modeParam = params.get("mode") || "signup";

  const [mode, setMode] = useState<"signup" | "signin">(modeParam as "signup" | "signin");
  const [step, setStep] = useState<"account" | "payment" | "signin">(mode === "signup" ? "account" : "signin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirmPassword: "",
    cardNumber: "", cardExpiry: "", cardCVV: "", cardName: "",
  });

  const planColors: Record<string, string> = { starter: "#8ba3c7", pro: "#4f9dff", elite: "#f59e0b" };
  const planPrices: Record<string, number> = { starter: 19, pro: 49, elite: 99 };
  const planColor = planColors[planParam] || "#4f9dff";

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "signup") {
      if (!form.name || !form.email || !form.password) return setError("All fields required.");
      if (form.password !== form.confirmPassword) return setError("Passwords don't match.");
      if (form.password.length < 8) return setError("Password must be at least 8 characters.");
      setStep("payment");
    } else {
      handleSignIn();
    }
  };

  const handleSignIn = () => {
    setLoading(true);
    setError("");
    // Demo: simulate login — in production, validate against your backend
    setTimeout(() => {
      const mockUser = {
        id: "user_" + Date.now(),
        email: form.email,
        name: form.name || "Member",
        plan: "pro" as const,
        planExpires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        savedPrompts: [],
        savedColors: [],
        createdAt: new Date(),
      };
      storeUser(mockUser);
      router.push("/dashboard");
    }, 1500);
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.cardNumber || !form.cardExpiry || !form.cardCVV || !form.cardName) {
      return setError("All payment fields required.");
    }
    setLoading(true);
    // Demo: simulate payment — integrate Stripe in production
    setTimeout(() => {
      const newUser = {
        id: "user_" + Date.now(),
        email: form.email,
        name: form.name,
        plan: planParam as "starter" | "pro" | "elite",
        planExpires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        savedPrompts: [],
        savedColors: [],
        createdAt: new Date(),
      };
      storeUser(newUser);
      router.push("/dashboard");
    }, 2000);
  };

  const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    return digits.length >= 3 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative" style={{ background: "var(--bg-primary)" }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="orb" style={{ width: 500, height: 500, top: "10%", left: "50%", transform: "translateX(-50%)", background: `radial-gradient(circle, ${planColor} 0%, transparent 70%)`, opacity: 0.1 }} />
        <div className="grid-bg absolute inset-0 opacity-40" />
      </div>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 mb-10">
        <div className="w-9 h-9 rounded-xl btn-primary flex items-center justify-center text-white font-display font-bold">N</div>
        <span className="font-display font-bold text-xl">NeuralHub</span>
      </Link>

      <div className="w-full max-w-md relative z-10">
        {/* Payment gate notice */}
        <div className="glass rounded-2xl p-4 mb-6 flex items-center gap-3" style={{ border: "1px solid rgba(79,157,255,0.2)" }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ background: "rgba(79,157,255,0.1)" }}>🔐</div>
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>
            <strong style={{ color: "var(--text-primary)" }}>Subscription required for access.</strong>
            {" "}All tools are gated behind an active plan.
          </div>
        </div>

        <div className="glass rounded-3xl p-8" style={{ border: "1px solid var(--border)" }}>
          {/* Mode toggle */}
          <div className="flex gap-1 p-1 rounded-xl mb-8" style={{ background: "rgba(255,255,255,0.03)" }}>
            {(["signup", "signin"] as const).map(m => (
              <button key={m} onClick={() => { setMode(m); setStep(m === "signup" ? "account" : "signin"); setError(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-display font-semibold transition-all ${mode === m ? "btn-primary text-white" : ""}`}
                style={mode !== m ? { color: "var(--text-muted)" } : {}}>
                {m === "signup" ? "Create Account" : "Sign In"}
              </button>
            ))}
          </div>

          {/* Step indicators for signup */}
          {mode === "signup" && (
            <div className="flex items-center gap-2 mb-8">
              {(["account", "payment"] as const).map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-display"
                      style={{
                        background: step === s ? planColor : i === 0 && step === "payment" ? "rgba(16,185,129,0.2)" : "var(--border)",
                        color: step === s ? "white" : i === 0 && step === "payment" ? "#10b981" : "var(--text-muted)",
                      }}>
                      {i === 0 && step === "payment" ? "✓" : i + 1}
                    </div>
                    <span className="text-xs" style={{ color: step === s ? "var(--text-primary)" : "var(--text-muted)" }}>
                      {s === "account" ? "Account" : "Payment"}
                    </span>
                  </div>
                  {i === 0 && <div className="flex-1 h-px mx-2" style={{ background: step === "payment" ? planColor : "var(--border)", minWidth: 24 }} />}
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded-xl text-sm" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#ef4444" }}>
              {error}
            </div>
          )}

          {/* ACCOUNT FORM */}
          {(step === "account" || step === ("signin" as string)) && (
            <form onSubmit={handleAccountSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-2xl mb-6">
                {mode === "signup" ? "Create your account" : "Welcome back"}
              </h2>

              {mode === "signup" && (
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Full Name</label>
                  <input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your full name" required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={e => e.target.style.borderColor = planColor}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
              )}

              <div>
                <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Email</label>
                <input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                  onFocus={e => e.target.style.borderColor = planColor}
                  onBlur={e => e.target.style.borderColor = "var(--border)"} />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Password</label>
                <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder={mode === "signup" ? "Min 8 characters" : "Your password"} required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                  onFocus={e => e.target.style.borderColor = planColor}
                  onBlur={e => e.target.style.borderColor = "var(--border)"} />
              </div>

              {mode === "signup" && (
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Confirm Password</label>
                  <input type="password" value={form.confirmPassword} onChange={e => update("confirmPassword", e.target.value)} placeholder="Repeat password" required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={e => e.target.style.borderColor = planColor}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
              )}

              <button type="submit" disabled={loading}
                className="btn-primary w-full py-3.5 rounded-xl text-white font-display font-bold text-sm mt-2 disabled:opacity-50">
                {loading ? "Signing in..." : mode === "signup" ? "Continue to Payment →" : "Sign In →"}
              </button>

              {mode === "signin" && (
                <div className="text-center">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    Don't have an account?{" "}
                    <button type="button" onClick={() => { setMode("signup"); setStep("account"); }}
                      className="underline transition-colors" style={{ color: "var(--accent-blue)" }}>Sign up</button>
                  </p>
                </div>
              )}
            </form>
          )}

          {/* PAYMENT FORM */}
          {step === "payment" && (
            <form onSubmit={handlePayment} className="space-y-4">
              <div className="mb-2">
                <h2 className="font-display font-bold text-2xl mb-1">Payment details</h2>
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  <span>Plan:</span>
                  <span className="font-semibold font-display px-2 py-0.5 rounded capitalize" style={{ background: `${planColor}18`, color: planColor }}>
                    {planParam} — ${planPrices[planParam]}/mo
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl flex items-center gap-2 text-xs" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.15)", color: "#10b981" }}>
                🔒 Secured by Stripe · 256-bit SSL · PCI Compliant
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Card Number</label>
                <input type="text" value={form.cardNumber} onChange={e => update("cardNumber", formatCard(e.target.value))} placeholder="1234 5678 9012 3456" maxLength={19} required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none font-mono transition-all"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                  onFocus={e => e.target.style.borderColor = planColor}
                  onBlur={e => e.target.style.borderColor = "var(--border)"} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Expiry</label>
                  <input type="text" value={form.cardExpiry} onChange={e => update("cardExpiry", formatExpiry(e.target.value))} placeholder="MM/YY" maxLength={5} required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none font-mono transition-all"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={e => e.target.style.borderColor = planColor}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>CVV</label>
                  <input type="text" value={form.cardCVV} onChange={e => update("cardCVV", e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="123" maxLength={4} required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none font-mono transition-all"
                    style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                    onFocus={e => e.target.style.borderColor = planColor}
                    onBlur={e => e.target.style.borderColor = "var(--border)"} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--text-muted)" }}>Name on Card</label>
                <input type="text" value={form.cardName} onChange={e => update("cardName", e.target.value)} placeholder="John Smith" required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                  onFocus={e => e.target.style.borderColor = planColor}
                  onBlur={e => e.target.style.borderColor = "var(--border)"} />
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary w-full py-3.5 rounded-xl text-white font-display font-bold text-sm mt-2 disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing payment...
                  </>
                ) : (
                  `Pay $${planPrices[planParam]}/mo & Activate Access →`
                )}
              </button>

              <button type="button" onClick={() => setStep("account")} className="w-full text-center text-sm" style={{ color: "var(--text-muted)" }}>
                ← Back to account details
              </button>
            </form>
          )}
        </div>

        <div className="text-center mt-6 text-xs" style={{ color: "var(--text-muted)" }}>
          By continuing, you agree to our{" "}
          <a href="#" className="underline" style={{ color: "var(--accent-blue)" }}>Terms of Service</a>
          {" "}and{" "}
          <a href="#" className="underline" style={{ color: "var(--accent-blue)" }}>Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={<div style={{ background: "var(--bg-primary)", minHeight: "100vh" }} />}>
      <AuthForm />
    </Suspense>
  );
}
