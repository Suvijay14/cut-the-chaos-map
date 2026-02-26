"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import {
  Building2,
  Heart,
  Music,
  Trophy,
  LayoutGrid,
  Link2,
  DollarSign,
  CheckSquare,
  MessageSquare,
  BarChart3,
  Check,
} from "lucide-react";

const ONBOARDING_COMPLETE_KEY = "ctc_onboarding_complete";

const EVENT_TYPES = [
  {
    value: "corporate",
    label: "Corporate Events",
    description: "conferences, team offsites, product launches",
    icon: Building2,
  },
  {
    value: "weddings",
    label: "Weddings & Social",
    description: "weddings, anniversaries, private parties",
    icon: Heart,
  },
  {
    value: "concerts",
    label: "Concerts & Entertainment",
    description: "music events, festivals, shows",
    icon: Music,
  },
  {
    value: "sports",
    label: "Sports & Competitions",
    description: "tournaments, races, sporting events",
    icon: Trophy,
  },
  {
    value: "mixed",
    label: "Mixed / Multiple types",
    description: "",
    icon: LayoutGrid,
  },
];

const EVENTS_PER_YEAR = ["1–5", "6–20", "21–50", "50+"];
const TEAM_SIZES = ["Just me", "2–5 people", "6–20 people", "20+ people"];

const CHALLENGES = [
  {
    value: "vendors",
    label: "Vendor Coordination",
    description: "Keeping all my vendors aligned and on schedule",
    icon: Link2,
  },
  {
    value: "budget",
    label: "Budget Tracking",
    description: "Staying on top of costs and preventing overruns",
    icon: DollarSign,
  },
  {
    value: "tasks",
    label: "Task Management",
    description: "Making sure nothing falls through the cracks",
    icon: CheckSquare,
  },
  {
    value: "communication",
    label: "Team Communication",
    description: "Keeping everyone on the same page",
    icon: MessageSquare,
  },
  {
    value: "all",
    label: "All of the above",
    description: "I need help across the board",
    icon: BarChart3,
  },
];

interface OnboardingFlowProps {
  user: { id: string; user_metadata?: { full_name?: string } };
}

export function OnboardingFlow({ user }: OnboardingFlowProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [eventTypes, setEventTypes] = useState<string[]>([]);
  const [eventsPerYear, setEventsPerYear] = useState<string>("");
  const [teamSize, setTeamSize] = useState<string>("");
  const [mainChallenge, setMainChallenge] = useState<string>("");
  const [direction, setDirection] = useState(1);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [buttonUnlocked, setButtonUnlocked] = useState(false);

  const firstName =
    (user.user_metadata?.full_name ?? "").split(" ")[0] || "there";

  const toggleEventType = (value: string) => {
    if (value === "mixed") {
      setEventTypes((prev) => (prev.includes("mixed") ? [] : ["mixed"]));
      return;
    }
    setEventTypes((prev) =>
      prev.includes(value)
        ? prev.filter((x) => x !== value)
        : [...prev.filter((x) => x !== "mixed"), value]
    );
  };

  const canContinue =
    step === 1
      ? eventTypes.length > 0
      : step === 2
        ? !!eventsPerYear
        : step === 3
          ? !!teamSize
          : step === 4
            ? !!mainChallenge
            : true;

  const handleContinue = () => {
    if (step < 4) {
      setDirection(1);
      setStep((s) => s + 1);
      return;
    }
    if (step === 4) {
      setShowSuccess(true);
      setTimeout(() => setButtonUnlocked(true), 1500);
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const handleGoToDashboard = async () => {
    if (!buttonUnlocked) return;
    setSaving(true);
    const supabase = createClient();
    try {
      await supabase.from("user_preferences").upsert(
        {
          user_id: user.id,
          event_types: eventTypes,
          events_per_year: eventsPerYear,
          team_size: teamSize,
          main_challenge: mainChallenge,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id" }
      );
    } catch (err) {
      console.error("user_preferences insert error", err);
    }
    try {
      await supabase.auth.updateUser({ data: { onboarding_complete: true } });
    } catch (err) {
      console.error("updateUser error", err);
    }
    if (typeof window !== "undefined") {
      localStorage.setItem(ONBOARDING_COMPLETE_KEY, "true");
    }
    setSaving(false);
    router.push("/dashboard");
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -100 : 100, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col items-center py-12 px-4">
      <p className="text-[#0D9488] font-bold text-lg mb-8">CUT THE CHAOS</p>

      <div className="w-full max-w-[600px] bg-white rounded-[20px] p-8 md:p-12 shadow-2xl">
        {/* Progress */}
        <div className="h-1 bg-[#E2E8F0] rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full bg-[#0D9488] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-[#94A3B8] text-[13px] mb-8">
          Step {step} of 4
        </p>

        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="q1"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold text-[#1E293B]">
                What types of events do you manage?
              </h2>
              <p className="text-[#64748B] text-sm">
                We&apos;ll customize your dashboard based on your answer
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EVENT_TYPES.map((opt) => {
                  const Icon = opt.icon;
                  const selected = eventTypes.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => toggleEventType(opt.value)}
                      className={`relative rounded-xl border-2 p-5 text-left bg-white transition-all hover:scale-[1.02] hover:shadow-lg ${
                        selected
                          ? "border-[#0D9488] bg-[#F0FDFA]"
                          : "border-[#E2E8F0]"
                      }`}
                    >
                      {selected && (
                        <div className="absolute top-3 right-3 text-[#0D9488]">
                          <Check className="h-5 w-5" />
                        </div>
                      )}
                      <Icon className="h-6 w-6 text-[#0D9488] mb-2" />
                      <p className="font-semibold text-[#1E293B]">{opt.label}</p>
                      {opt.description && (
                        <p className="text-sm text-[#64748B] mt-0.5">
                          {opt.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="q2"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold text-[#1E293B]">
                How many events do you run per year?
              </h2>
              <p className="text-[#64748B] text-sm">
                This helps us set the right defaults for your workspace
              </p>
              <div className="flex flex-wrap gap-2">
                {EVENTS_PER_YEAR.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setEventsPerYear(opt)}
                    className={`rounded-[50px] px-7 py-3 text-[15px] font-medium border-[1.5px] transition-colors ${
                      eventsPerYear === opt
                        ? "bg-[#0D9488] text-white border-[#0D9488]"
                        : "bg-white text-[#1E293B] border-[#E2E8F0]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="q3"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold text-[#1E293B]">
                How big is your team?
              </h2>
              <p className="text-[#64748B] text-sm">
                We&apos;ll configure team management features accordingly
              </p>
              <div className="flex flex-wrap gap-2">
                {TEAM_SIZES.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setTeamSize(opt)}
                    className={`rounded-[50px] px-7 py-3 text-[15px] font-medium border-[1.5px] transition-colors ${
                      teamSize === opt
                        ? "bg-[#0D9488] text-white border-[#0D9488]"
                        : "bg-white text-[#1E293B] border-[#E2E8F0]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && !showSuccess && (
            <motion.div
              key="q4"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-xl font-bold text-[#1E293B]">
                What&apos;s your biggest challenge right now?
              </h2>
              <p className="text-[#64748B] text-sm">
                We&apos;ll highlight the features that solve this first
              </p>
              <div className="space-y-3">
                {CHALLENGES.map((opt) => {
                  const Icon = opt.icon;
                  const selected = mainChallenge === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMainChallenge(opt.value)}
                      className={`w-full relative rounded-xl border-2 p-5 text-left bg-white transition-all flex items-start gap-3 ${
                        selected
                          ? "border-[#0D9488] bg-[#F0FDFA]"
                          : "border-[#E2E8F0]"
                      }`}
                    >
                      <Icon className="h-6 w-6 text-[#0D9488] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#1E293B]">{opt.label}</p>
                        <p className="text-sm text-[#64748B] mt-0.5">
                          {opt.description}
                        </p>
                      </div>
                      {selected && (
                        <div className="absolute top-4 right-4 text-[#0D9488]">
                          <Check className="h-5 w-5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 4 && showSuccess && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 text-center py-4"
            >
              <motion.div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0D9488]/20 text-[#0D9488]"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Check className="h-8 w-8" strokeWidth={2.5} />
              </motion.div>
              <h2 className="text-xl font-bold text-[#1E293B]">
                You&apos;re all set, {firstName}!
              </h2>
              <p className="text-[#64748B] text-sm">
                Your workspace is configured. Let&apos;s cut some chaos.
              </p>
              <button
                type="button"
                onClick={handleGoToDashboard}
                disabled={!buttonUnlocked || saving}
                className="w-full h-12 rounded-lg bg-[#0D9488] text-white font-semibold disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
              >
                {saving ? "Saving..." : "Go to my Dashboard →"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {step <= 4 && !showSuccess && (
          <div className="mt-10 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="text-[#94A3B8] text-sm font-medium hover:text-[#1E293B]"
              >
                ← Back
              </button>
            ) : (
              <div />
            )}
            <button
              type="button"
              onClick={handleContinue}
              disabled={!canContinue}
              className="ml-auto h-12 px-8 rounded-lg bg-[#0D9488] text-white font-medium disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
            >
              Continue →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
