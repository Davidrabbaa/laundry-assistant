import type { Metadata } from "next";
import AuthGate from "@/components/AuthGate";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laundry Assistant",
  description: "Plan safer laundry loads",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 md:flex-row">
        <AuthGate>{children}</AuthGate>
      </body>
    </html>
  );
}