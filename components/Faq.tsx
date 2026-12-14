import { faqs } from "@/lib/faq";

export function Faq() {
  return (
    <section id="preguntas" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-400">
            <span className="text-signal">{"//"}</span> Preguntas frecuentes
          </p>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white md:text-5xl">
            Lo que suelen preguntarnos.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-400">
            ¿No ves tu duda? Escríbenos por WhatsApp o usa el cotizador para tener un precio estimado al momento.
          </p>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-start gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
                <span className="pt-1 font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="flex-1 text-base font-semibold text-white sm:text-lg">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="pt-0.5 font-mono text-lg text-slate-500 transition group-open:rotate-45 group-open:text-spark"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pl-9 pr-8 text-sm leading-7 text-slate-400 sm:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
