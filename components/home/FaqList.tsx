/** The open-and-close question list used on the homepage and country pages. */
export function FaqList({ items, title = "Questions owners ask us." }: { items: { question: string; answer: string }[]; title?: string }) {
  return (
    <section id="faq" className="container-x mt-32 scroll-mt-20 sm:mt-40">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr]">
        <h2 className="h-section">{title}</h2>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.question} className="faq group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium sm:text-xl [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-500 group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
