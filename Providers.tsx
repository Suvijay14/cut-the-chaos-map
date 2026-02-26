"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import NextTopLoader from "nextjs-toploader";
import { queryClient } from "@/lib/queryClient";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NextTopLoader color="#0D9488" showSpinner={false} />
      {children}
    </QueryClientProvider>
  );
}
