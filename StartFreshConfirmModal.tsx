"use client";

import { useCallback } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/Button";
import { clearEvents } from "@/lib/store";

const DEMO_SEEN_KEY = "ctc_demo_seen";
const DEMO_EXPLORING_KEY = "ctc_demo_exploring";

function runConfetti(): void {
  const duration = 2000;
  const end = Date.now() + duration;
  const colors = ["#0D9488", "#ffffff"];

  (function frame() {
    confetti({
      particleCount: 2,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 2,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

interface StartFreshConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmed: () => void;
}

export function StartFreshConfirmModal({
  isOpen,
  onClose,
  onConfirmed,
}: StartFreshConfirmModalProps) {
  const handleConfirm = useCallback(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(DEMO_SEEN_KEY, "true");
        window.localStorage.removeItem(DEMO_EXPLORING_KEY);
      }
    } catch {}
    clearEvents();
    runConfetti();
    onConfirmed();
    onClose();
  }, [onConfirmed, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      aria-labelledby="start-fresh-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      />
      <div className="relative rounded-xl border border-border-light bg-white p-6 shadow-xl max-w-md w-full">
        <h2
          id="start-fresh-modal-title"
          className="text-xl font-bold text-text-primary mb-2"
        >
          Start with a clean slate?
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          This will remove all sample events. Your dashboard will be empty and
          ready for your own events.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirm}>
            Yes, start fresh
          </Button>
        </div>
      </div>
    </div>
  );
}
