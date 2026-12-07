"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

const cards = [
  { href: "/wardrobe", title: "Wardrobe", text: "Save your clothes and their care instructions." },
  { href: "/load-planner", title: "Load Planner", text: "Find which items can be washed together." },
  { href: "/stains", title: "Stain Help", text: "Get fabric-safe stain advice." },
];

export default function Dashboard() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    fetch(`${API_URL}/health/db`)
      .then((response) => {
        if (!response.ok) throw new Error();
        setStatus("Backend and database connected");
      })
      .catch(() => setStatus("Could not reach the backend or database"));
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">{status}</p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-lg border border-slate-200 bg-white p-5 hover:border-sky-400"
          >
            <h2 className="font-semibold">{card.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{card.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}