"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export default function Home() {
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
    <main className="p-8">
      <h1 className="text-2xl font-bold">Laundry Assistant</h1>
      <p className="mt-4">{status}</p>
    </main>
  );
}