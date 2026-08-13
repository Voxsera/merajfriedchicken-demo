import { PageHeader } from '../components/common/PageHeader'
import { ContactSection } from '../components/contact/ContactSection'

export function ContactPage() {
  return (
    <main>
      <PageHeader
        copy="We would love to hear from you. Visit our restaurant, call our team, or send us a message online."
        eyebrow="Contact Miraj Fried Chicken"
        title="Get in Touch with Our Store Manager"
      />
      <ContactSection />
    </main>
  )
}
