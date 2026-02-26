"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { useAuthStore } from "@/lib/authStore";
import { Loader2 } from "lucide-react";

type Tab = "login" | "signup";

interface AuthFormProps {
  onSuccess?: () => void;
  defaultTab?: Tab;
}

export function AuthForm({ onSuccess, defaultTab = "login" }: AuthFormProps) {
  const router = useRouter();
  const { setUser, setSessionChecked } = useAuthStore();
  const [tab, setTab] = useState<Tab>(defaultTab);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordMinLength = password.length >= 8;
  const passwordHasNumber = /\d/.test(password);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!email.trim()) next.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) next.email = "Enter a valid email";
    if (!password) next.password = "Password is required";
    if (tab === "signup") {
      if (!fullName.trim()) next.fullName = "Full name is required";
      if (password.length < 8) next.password = "Password must be at least 8 characters";
      if (password !== confirmPassword) next.confirmPassword = "Passwords do not match";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!validate()) return;
    setLoading(true);
    const supabase = createClient();
    try {
      if (tab === "login") {
        const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) {
          setError(err.message);
          setLoading(false);
          return;
        }
        setUser(data.user ?? null);
        setSessionChecked(true);
        const complete = data.user?.user_metadata?.onboarding_complete === true;
        if (complete) router.push("/dashboard");
        else router.push("/onboarding");
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        });
        if (err) {
          setError(err.message);
          setLoading(false);
          return;
        }
        setUser(data.user ?? null);
        setSessionChecked(true);
        router.push("/onboarding");
      }
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { data, error: err } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (err) setError(err.message);
    else if (data?.url) window.location.href = data.url;
    setLoading(false);
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex gap-6 border-b border-[#E2E8F0] mb-6">
        <button
          type="button"
          onClick={() => setTab("login")}
          className={`pb-3 text-sm font-medium transition-colors relative ${
            tab === "login" ? "text-[#0D9488]" : "text-[#64748B]"
          }`}
        >
          Log in
          {tab === "login" && (
            <motion.div
              layoutId="authTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0D9488]"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>
        <button
          type="button"
          onClick={() => setTab("signup")}
          className={`pb-3 text-sm font-medium transition-colors relative ${
            tab === "signup" ? "text-[#0D9488]" : "text-[#64748B]"
          }`}
        >
          Sign up
          {tab === "signup" && (
            <motion.div
              layoutId="authTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0D9488]"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {tab === "signup" && (
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-[#1E293B] mb-1">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#0D9488] ${
                errors.fullName ? "border-red-500" : "border-[#E2E8F0]"
              }`}
              placeholder="Jane Doe"
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
            )}
          </div>
        )}

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1E293B] mb-1">
            {tab === "signup" ? "Work Email" : "Email"}
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full rounded-lg border px-4 py-3 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#0D9488] ${
              errors.email ? "border-red-500" : "border-[#E2E8F0]"
            }`}
            placeholder="you@company.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-[#1E293B] mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full rounded-lg border px-4 py-3 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#0D9488] ${
              errors.password ? "border-red-500" : "border-[#E2E8F0]"
            }`}
            placeholder="••••••••"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          {tab === "signup" && (
            <div className="flex flex-wrap gap-3 mt-2 text-xs">
              <span className={passwordMinLength ? "text-green-600" : "text-[#64748B]"}>
                {passwordMinLength ? "✓" : "○"} At least 8 characters
              </span>
              <span className={passwordHasNumber ? "text-green-600" : "text-[#64748B]"}>
                {passwordHasNumber ? "✓" : "○"} At least one number
              </span>
            </div>
          )}
        </div>

        {tab === "signup" && (
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#1E293B] mb-1">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#0D9488] ${
                errors.confirmPassword ? "border-red-500" : "border-[#E2E8F0]"
              }`}
              placeholder="••••••••"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
            )}
          </div>
        )}

        {error && (
          <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-lg bg-[#0D9488] text-white font-medium flex items-center justify-center gap-2 disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : tab === "login" ? (
            "Log in"
          ) : (
            "Create account"
          )}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#E2E8F0]" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-2 text-[#64748B]">or</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        disabled={loading}
        className="w-full h-12 rounded-lg border border-[#E2E8F0] text-[#1E293B] font-medium flex items-center justify-center gap-2 hover:bg-[#F8FAFC] transition-colors disabled:opacity-70"
      >
        Continue with Google
      </button>
    </div>
  );
}
