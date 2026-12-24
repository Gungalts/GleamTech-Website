"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-border-color bg-surface p-8 text-center">
        <p className="font-medium text-foreground">Pesan Anda sudah kami terima.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Terima kasih sudah menghubungi Gleam Tech. Kami akan membalas secepatnya.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Nama
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1.5 w-full rounded-lg border border-border-color bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-border-color bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label htmlFor="business" className="text-sm font-medium text-foreground">
          Jenis Usaha (opsional)
        </label>
        <input
          id="business"
          name="business"
          placeholder="Misal: toko grosir, bengkel, apotek"
          className="mt-1.5 w-full rounded-lg border border-border-color bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-lg border border-border-color bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-accent"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 w-fit rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-all duration-300 ease-fluid hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60"
      >
        {status === "sending" ? "Mengirim..." : "Kirim Pesan"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.
        </p>
      )}
    </form>
  );
}
