"use client";

import { motion } from "framer-motion";

interface DemoOverlayProps {
  onStartFresh: () => void;
  onExploreSample: () => void;
}

export function DemoOverlay({ onStartFresh, onExploreSample }: DemoOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: "rgba(0, 0, 0, 0.75)",
        backdropFilter: "blur(2px)",
        width: "100vw",
        height: "100vh",
        top: 0,
        left: 0,
      }}
      aria-modal="true"
      role="dialog"
      aria-labelledby="demo-overlay-headline"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center justify-center text-center px-4"
      >
        <p
          className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
          style={{ color: "#0D9488" }}
        >
          Welcome to your workspace
        </p>
        <h1
          id="demo-overlay-headline"
          className="text-[48px] font-light text-white leading-tight"
        >
          This is how you
        </h1>
        <h2
          className="text-[64px] font-extrabold leading-tight mt-1"
          style={{ color: "#0D9488" }}
        >
          Cut the Chaos.
        </h2>
        <p
          className="mt-6 text-base max-w-[480px] mx-auto leading-relaxed"
          style={{ color: "#94A3B8", lineHeight: 1.6 }}
        >
          Your dashboard is ready. Sample events are loaded so you can explore.
          When you&apos;re ready, start fresh with your own.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <motion.button
            type="button"
            onClick={onStartFresh}
            className="px-9 py-4 rounded-full text-base font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:brightness-110"
            style={{ background: "#0D9488" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Let&apos;s Start Fresh →
          </motion.button>
          <motion.button
            type="button"
            onClick={onExploreSample}
            className="px-9 py-4 rounded-full text-base font-semibold text-white border transition-all duration-200 hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,0.3)" }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Sample Data
          </motion.button>
        </div>
        <p
          className="mt-4 text-xs"
          style={{ color: "#475569" }}
        >
          Sample data is never saved to your account.
        </p>
      </motion.div>
    </motion.div>
  );
}
