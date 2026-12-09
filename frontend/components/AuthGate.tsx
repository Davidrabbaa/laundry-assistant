"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { supabase } from "@/lib/supabase";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const onLoginPage = pathname === "/login";

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoggedIn(session !== null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (loggedIn === false && !onLoginPage) router.replace("/login");
    if (loggedIn === true && onLoginPage) router.replace("/");
  }, [loggedIn, onLoginPage, router]);

  if (loggedIn === null || loggedIn === onLoginPage) {
    return <p className="p-8 text-slate-500">Loading...</p>;
  }

  if (onLoginPage) {
    return <main className="flex-1 p-6">{children}</main>;
  }

  return (
    <>
      <Sidebar />
      <main className="flex-1 p-6 md:p-8">{children}</main>
    </>
  );
}