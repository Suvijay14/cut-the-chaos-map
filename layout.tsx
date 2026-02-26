import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";

export const metadata: Metadata = {
  title: "CUT THE CHAOS - Event Dashboard",
  description: "Event management dashboard",
};

const ClientApp = dynamic(
  () => import("@/components/ClientApp").then((m) => ({ default: m.ClientApp })),
  {
    loading: () => (
      <div className="min-h-screen w-full bg-[#0A0F1E] flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-[#0D9488] border-t-transparent rounded-full animate-spin" />
      </div>
    ),
    ssr: false,
  }
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ClientApp>{children}</ClientApp>
      </body>
    </html>
  );
}
