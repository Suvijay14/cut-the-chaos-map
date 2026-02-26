"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

const SPLASH_SEEN_KEY = "ctc_splash_seen";

export function SplashScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState(0);
  const [stat1, setStat1] = useState(0);
  const [stat2, setStat2] = useState(0);
  const [stat3, setStat3] = useState(0);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1500);
    const t3 = setTimeout(() => setPhase(3), 2500);
    const t4 = setTimeout(() => setPhase(4), 3500);
    const t5 = setTimeout(() => setPhase(5), 4200);
    const t6 = setTimeout(() => setCtaVisible(true), 4500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, []);

  useEffect(() => {
    if (phase < 5) return;
    const duration = 1000;
    const steps = 60;
    const stepMs = duration / steps;
    const targets = [500, 10000, 0];
    let step = 0;
    const iv = setInterval(() => {
      step++;
      const p = step / steps;
      setStat1(Math.round(targets[0] * p));
      setStat2(Math.round(targets[1] * p));
      setStat3(p >= 1 ? 0 : Math.round(0)); // "Zero" stays 0, we show "Zero" text when stat3 === 0
      if (step >= steps) clearInterval(iv);
    }, stepMs);
    return () => clearInterval(iv);
  }, [phase]);

  const handleCta = () => {
    setExiting(true);
    setTimeout(() => {
      if (typeof window !== "undefined") {
        localStorage.setItem(SPLASH_SEEN_KEY, "true");
      }
      router.push("/login");
    }, 400);
  };

  const line1 = "Events don't run themselves.".split(" ");
  const line2 = "You do.";

  return (
    <div
      className={`min-h-screen w-screen overflow-hidden bg-[#0A0F1E] relative transition-opacity duration-[400ms] ${
        exiting ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Gradient orbs */}
      <motion.div
        className="absolute rounded-full bg-[#0D9488] opacity-30 blur-[120px] w-[600px] h-[600px] -top-[200px] -left-[200px]"
        animate={{
          x: [0, 30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      <motion.div
        className="absolute rounded-full bg-[#4F46E5] opacity-20 blur-[160px] w-[800px] h-[800px] -bottom-[300px] -right-[300px]"
        animate={{
          x: [0, -40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      {/* Navbar */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 py-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 1 ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-lg font-bold text-white">CUT THE CHAOS</span>
        <Link
          href="/login"
          className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors"
        >
          Log in
        </Link>
      </motion.header>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4">
        {/* Brand mark line */}
        <motion.div
          className="h-[1px] bg-[#0D9488] mb-6"
          initial={{ width: 0 }}
          animate={{ width: phase >= 2 ? 120 : 0 }}
          transition={{ duration: 0.5 }}
          style={{ minWidth: 0 }}
        />

        {/* Headline line 1 */}
        <div className="flex flex-wrap justify-center gap-x-2 mb-2">
          {line1.map((word, i) => (
            <motion.span
              key={i}
              className="text-white text-3xl md:text-4xl font-semibold"
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: phase >= 3 ? 1 : 0,
                y: phase >= 3 ? 0 : 30,
              }}
              transition={{ delay: 0.15 * i, duration: 0.4 }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Headline line 2 */}
        <motion.p
          className="text-[#0D9488] text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: phase >= 3 ? 1 : 0,
            y: phase >= 3 ? 0 : 30,
          }}
          transition={{ delay: 0.3 + line1.length * 0.15, duration: 0.4 }}
        >
          {line2}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          className="text-[#94A3B8] text-lg max-w-[500px] text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 4 ? 1 : 0 }}
          transition={{ duration: 0.7 }}
        >
          Cut the Chaos is your command center for flawless event execution.
        </motion.p>

        {/* Stat counters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 5 ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {[
            { value: stat1, suffix: "+", label: "Events Managed" },
            { value: stat2, suffix: "+", label: "Tasks Automated" },
            { value: stat3, suffix: "", label: "Chaos Tolerated", zero: true },
          ].map((item, i) => (
            <div
              key={i}
              className="border border-[#0D9488]/30 rounded-xl bg-[#0D1526] px-6 py-6 min-w-[140px] text-center"
            >
              <p className="text-2xl font-bold text-white">
                {item.zero ? "Zero" : `${item.value.toLocaleString()}${item.suffix}`}
              </p>
              <p className="text-sm text-[#94A3B8] mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          type="button"
          onClick={handleCta}
          className="bg-[#0D9488] text-white px-10 py-4 rounded-[50px] font-semibold text-base hover:scale-105 hover:brightness-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2 focus:ring-offset-[#0A0F1E]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={
            ctaVisible
              ? {
                  scale: 1,
                  opacity: 1,
                  boxShadow: [
                    "0 0 0 0 rgba(13, 148, 136, 0.4)",
                    "0 0 0 20px rgba(13, 148, 136, 0)",
                  ],
                }
              : { scale: 0.8, opacity: 0 }
          }
          transition={
            ctaVisible
              ? {
                  scale: { type: "spring", stiffness: 200, damping: 20 },
                  opacity: { duration: 0.3 },
                  boxShadow: { duration: 2, repeat: Infinity },
                }
              : {}
          }
        >
          Start Running Events →
        </motion.button>
      </main>
    </div>
  );
}
