import type { Metadata } from "next";
import Sidebar from "@/components/Sidebar";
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
        <Sidebar />
        <main className="flex-1 p-6 md:p-8">{children}</main>
      </body>
    </html>
  );
}