"use client"

import { useState } from "react"

const faqs = [
  {
    q: "How do I get it?",
    a: "MaxForm is in a private iPhone beta. Leave your email and we'll send a TestFlight invite when your spot opens.",
  },
  {
    q: "What does the face score measure?",
    a: "Skin clarity, under-eye, texture and fullness, which can change week to week, plus structure like symmetry and proportions, which settles over your scans. The map shows where each reading came from.",
  },
  {
    q: "What does the voice scan measure?",
    a: "How you sound when you talk: pace, filler words, pitch range and how steady you are. It doesn't judge what you say.",
  },
  {
    q: "Why does my score barely move after one scan?",
    a: "Your score is the middle of your recent scans. Lighting and angle can swing a single photo, so one scan can't move it much on its own.",
  },
  {
    q: "Is it free?",
    a: "Yes, during the beta.",
  },
  {
    q: "Is it medical advice?",
    a: "No. MaxForm is for self-improvement and tracking. For a skin or health concern, see a doctor.",
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
      <h2 className="text-4xl font-black tracking-tighter sm:text-5xl">Questions</h2>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-medium"
              >
                {item.q}
                <span
                  className={`shrink-0 text-xl font-light text-muted-foreground transition-transform duration-300 ease-out ${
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
                <p className="overflow-hidden pb-6 pr-8 leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            </div>
          )
        })}
      </div>
      </div>
    </section>
  )
}
