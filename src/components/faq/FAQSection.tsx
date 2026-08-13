import { faqs } from '../../data/restaurant'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/Accordion'

export function FAQSection() {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="text-sm font-black uppercase text-[var(--color-red)]">FAQs</p>
          <h2 className="mt-3 text-4xl font-black leading-none text-[var(--color-near-black)] md:text-6xl">
            Structured answers, ready for real operations.
          </h2>
        </div>
        <Accordion className="rounded-md bg-white px-5 shadow-[0_18px_44px_rgba(20,9,9,0.08)]" collapsible defaultValue={faqs[0]?.id} type="single">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
