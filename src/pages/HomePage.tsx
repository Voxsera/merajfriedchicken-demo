import { ContactSection } from '../components/contact/ContactSection'
import { FAQSection } from '../components/faq/FAQSection'
import { AboutPreview } from '../components/home/AboutPreview'
import { FeaturedFood } from '../components/home/FeaturedFood'
import { HeroSection } from '../components/home/HeroSection'

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedFood />
      <AboutPreview />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
