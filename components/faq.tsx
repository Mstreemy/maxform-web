const faqs = [
  {
    q: "How do I get MaxForm?",
    a: "MaxForm is currently in beta on Apple TestFlight. Tap any “Join the beta” button to install TestFlight and get the app on your iPhone.",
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
    a: "The beta is free to join. There's also MaxForm Plus for people who want deeper insights and more from their AI mentor.",
  },
  {
    q: "Do I need an account?",
    a: "You can sign in with Apple — no lengthy signup. Your progress, rankings, and friends are tied to your profile.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked</h2>
      <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card">
        {faqs.map((item) => (
          <details key={item.q} className="group px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-medium marker:hidden">
              {item.q}
              <span className="ml-4 text-primary transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
