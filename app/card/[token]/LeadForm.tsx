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
      <p className="mt-6 text-center text-sm text-run">
        Thanks — your details were sent.
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 block w-full text-center text-sm text-muted transition-colors hover:text-signal"
      >
        Want {ownerName.split(" ")[0]} to have your details too? →
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-2">
      <p className="text-center text-sm text-muted">
        Leave your name and a way to reach you.
      </p>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={200}
        required
        className="w-full border border-line bg-panel px-4 py-3 text-sm outline-none placeholder:text-faint focus:border-ink"
      />
      <input
        type="text"
        placeholder="Email or phone"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        maxLength={200}
        required
        className="w-full border border-line bg-panel px-4 py-3 text-sm outline-none placeholder:text-faint focus:border-ink"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex-1 bg-ink py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
        >
          Cancel
        </button>
      </div>
      {status === "error" && (
        <p className="text-center text-sm text-signal">
          Something went wrong. Try again.
        </p>
      )}
    </form>
  );
}