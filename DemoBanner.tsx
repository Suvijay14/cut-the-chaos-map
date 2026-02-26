"use client";

interface DemoBannerProps {
  onStartFresh: () => void;
}

export function DemoBanner({ onStartFresh }: DemoBannerProps) {
  return (
    <div
      className="h-9 flex items-center justify-between px-4 shrink-0"
      style={{
        background: "linear-gradient(90deg, #0D9488, #0F766E)",
        height: "36px",
      }}
    >
      <span className="text-white text-sm font-medium">
        You&apos;re exploring sample data — this is not your real workspace.
      </span>
      <button
        type="button"
        onClick={onStartFresh}
        className="text-white text-sm font-medium underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
      >
        Start Fresh →
      </button>
    </div>
  );
}
