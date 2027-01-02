import type { Faq } from '@/lib/catalogue'

/** Questions and answers as native <details>, so the text is in the page even while closed. */
export default function Faqs({ faqs, heading = 'Questions brides ask' }: { faqs: Faq[]; heading?: string }) {
  return (
    <section>
      <h2 className="text-xl font-light tracking-[0.08em] text-foreground mb-4">{heading}</h2>
      <div className="border-t border-border">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-light text-foreground hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
              <h3>{question}</h3>
              <span aria-hidden className="text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 text-sm font-light text-white/70 leading-relaxed">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
