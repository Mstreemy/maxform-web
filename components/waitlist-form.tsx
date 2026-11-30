"use client"

import { useState } from "react"
import { ArrowRight, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

type Status = "idle" | "loading" | "success" | "error"

export function WaitlistForm({
  className,
  tone = "default",
  id,
}: {
  className?: string
  tone?: "default" | "inverted"
  id?: string
}) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")
  const inverted = tone === "inverted"

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "loading") return
    const company = String(new FormData(e.currentTarget).get("company") ?? "")
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.")
      setStatus("success")
    } catch (err) {
      setStatus("error")
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
  }

  if (status === "success") {
    return (
      <div
        id={id}
        role="status"
        className={cn(
          "flex w-full max-w-md items-center gap-3 rounded-2xl border px-5 py-4 text-left",
          inverted ? "border-primary-foreground/20 bg-primary-foreground/10" : "border-primary/20 bg-primary/5",
          className,
        )}
      >
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
            inverted ? "bg-background text-primary" : "bg-primary text-primary-foreground",
          )}
        >
          <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
        </span>
        <p className="text-sm leading-snug">
          <span className="block font-semibold">You&apos;re on the list.</span>
          <span className={inverted ? "text-primary-foreground/75" : "text-muted-foreground"}>
            We&apos;ll reach out when your invite is ready.
          </span>
        </p>
      </div>
    )
  }

  return (
    <form id={id} onSubmit={onSubmit} className={cn("w-full max-w-md", className)}>
      <div
        className={cn(
          "flex flex-col gap-2 rounded-2xl border p-1.5 shadow-lg transition-shadow focus-within:ring-4 sm:flex-row",
          inverted
            ? "border-transparent bg-background shadow-black/10 focus-within:ring-primary-foreground/25"
            : "border-border bg-card shadow-primary/10 focus-within:ring-primary/15",
        )}
      >
        <label htmlFor={`${id ?? "waitlist"}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id ?? "waitlist"}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={status === "error"}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
        {/* Honeypot, hidden from people and assistive tech */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-70"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : null}
          Join waitlist
          {status !== "loading" && (
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
      <p
        role="alert"
        className={cn(
          "mt-2 min-h-5 px-2 text-sm",
          inverted ? "text-primary-foreground" : "text-destructive",
          status !== "error" && "sr-only",
        )}
      >
        {status === "error" ? message : ""}
      </p>
    </form>
  )
}
