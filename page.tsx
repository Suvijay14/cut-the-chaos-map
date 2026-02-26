"use client";

import { AuthForm } from "@/components/AuthForm";
import { motion } from "framer-motion";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left column - desktop only */}
      <div className="hidden md:flex md:w-1/2 bg-[#0A0F1E] relative overflow-hidden flex-col items-center justify-center px-8">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        <motion.div
          className="absolute rounded-full bg-[#0D9488] opacity-30 blur-[80px] w-[400px] h-[400px] top-1/4 -left-20"
          animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.div
          className="absolute rounded-full bg-[#4F46E5] opacity-20 blur-[100px] w-[500px] h-[500px] bottom-1/4 -right-20"
          animate={{ x: [0, -25, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
        <div className="relative z-10 text-center max-w-[380px]">
          <p className="text-[#CBD5E1] italic text-lg">
            &ldquo;The difference between a chaotic event and a flawless one is the
            system behind it.&rdquo;
          </p>
          <div className="mt-8">
            <p className="text-[#0D9488] font-bold text-lg">CUT THE CHAOS</p>
            <p className="text-[#64748B] text-sm mt-1">Event execution, simplified</p>
          </div>
        </div>
      </div>

      {/* Right column - form */}
      <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-[#1E293B] mb-1">
            Welcome back
          </h1>
          <p className="text-[#64748B] text-sm mb-8">
            Sign in to your Cut the Chaos workspace
          </p>
          <AuthForm />
        </div>
      </div>
    </div>
  );
}
