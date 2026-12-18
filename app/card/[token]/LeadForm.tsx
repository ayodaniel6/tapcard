"use client";

import { useState } from "react";

export default function LeadForm({
  token,
  ownerName,
}: {
  token: string;
  ownerName: string;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, name, contact }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setName("");
      setContact("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="mt-6 text-center text-sm text-emerald-400">
        Thanks — your details were sent.
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 block w-full text-center text-sm text-slate-400 hover:text-white transition"
      >
        Want {ownerName.split(" ")[0]} to have your details too? →
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-2">
      <p className="text-center text-sm text-slate-400">
        Leave your name and a way to reach you.
      </p>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={200}
        required
        className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-slate-700"
      />
      <input
        type="text"
        placeholder="Email or phone"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        maxLength={200}
        required
        className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none focus:ring-2 focus:ring-slate-700"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex-1 rounded-full bg-white text-slate-950 font-semibold py-3 text-sm disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-full px-4 text-sm text-slate-400 hover:text-white transition"
        >
          Cancel
        </button>
      </div>
      {status === "error" && (
        <p className="text-center text-sm text-red-400">
          Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}