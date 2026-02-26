"use client";

import { Providers } from "@/components/Providers";
import { FlowGuard } from "@/components/FlowGuard";

/** Wraps app with providers and auth guard. Loaded dynamically so layout chunk stays small and avoids ChunkLoadError timeout. */
export function ClientApp({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <FlowGuard>{children}</FlowGuard>
    </Providers>
  );
}
