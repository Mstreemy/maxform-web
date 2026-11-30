"use client"

import { useState } from "react"

const faqs = [
  {
    q: "How do I get MaxForm?",
    a: "MaxForm is invite-only right now. Join the waitlist with your email and we'll send an invite to the iPhone beta as spots open up.",
  },
  {
    q: "How long is the wait?",
    a: "We're letting people in gradually so every early member gets a great experience. Invites go out in small waves, so there's no fixed date, but joining sooner puts you earlier in line.",
  },
  {
    q: "What does the score actually measure?",
    a: "Your Form Score blends two core areas: Appearance (from a face scan) and Presence (how you come across). Each check-in updates your score so you can track real progress.",
  },
  {
    q: "How much time does it take?",
    a: "Two quick check-ins a day are enough to keep your score current and maintain your streak. Most sessions take under a minute.",
  },
  {
    q: "Is it free?",
    a: "The beta is free for invited members. There's also MaxForm Plus for people who want deeper insights and more from their AI mentor.",
  },
  {
    q: "Do I need an account?",
    a: "You can sign in with Apple — no lengthy signup. Your progress, rankings, and friends are tied to your profile.",
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked</h2>
      <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div key={item.q} className="px-6">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-medium"
              >
                {item.q}
                <span
                  className={`shrink-0 text-primary transition-transform duration-300 ease-out ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <p className="overflow-hidden pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
