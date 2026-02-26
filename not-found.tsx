import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0F1E] flex flex-col items-center justify-center px-4">
      <div className="flex items-center gap-4 text-white">
        <span className="text-6xl font-bold">404</span>
        <span className="text-xl border-l border-[#334155] pl-4">
          This page could not be found.
        </span>
      </div>
      <p className="text-[#94A3B8] mt-6 text-center max-w-md">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 px-6 py-3 rounded-lg bg-[#0D9488] text-white font-medium hover:bg-[#0D9488]/90 transition-colors"
      >
        Go to CUT THE CHAOS
      </Link>
    </div>
  );
}
