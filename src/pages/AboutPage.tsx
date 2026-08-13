import { PageHeader } from '../components/common/PageHeader'
import { AboutPreview } from '../components/home/AboutPreview'
import { restaurant } from '../data/restaurant'

export function AboutPage() {
  return (
    <main>
      <PageHeader
        copy={restaurant.aboutCopy}
        eyebrow="Our Story & Quality Promise"
        title="Passionate About Fresh, Golden & Crispy Fried Chicken."
      />
      <AboutPreview />
    </main>
  )
}
