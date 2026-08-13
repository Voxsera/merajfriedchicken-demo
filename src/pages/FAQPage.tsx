import { PageHeader } from '../components/common/PageHeader'
import { FAQSection } from '../components/faq/FAQSection'

export function FAQPage() {
  return (
    <main>
      <PageHeader
        copy="Everything you need to know about our online ordering, 100% Halal chicken, express delivery, and dining in."
        eyebrow="Frequently Asked Questions"
        title="Quick Answers to Common Inquiries"
      />
      <FAQSection />
    </main>
  )
}
