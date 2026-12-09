"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/wardrobe", label: "Wardrobe" },
  { href: "/load-planner", label: "Load Planner" },
  { href: "/stains", label: "Stain Help" },
  { href: "/machines", label: "Machines" },
  { href: "/history", label: "History" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-slate-200 bg-white p-4 md:w-56 md:shrink-0 md:border-r md:border-b-0">
      <p className="mb-4 text-lg font-bold text-sky-700">Laundry Assistant</p>
      <nav className="flex flex-wrap gap-1 md:flex-col">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            className={`rounded-md px-3 py-2 text-sm ${
              pathname === link.href
                ? "bg-sky-100 font-semibold text-sky-800"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => supabase.auth.signOut({ scope: "local" })}
        className="mt-4 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
      >
        Log out
      </button>
    </aside>
  );
}