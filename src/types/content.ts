export type NavItem = {
  label: string
  href: string
}

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  featured?: boolean
}

export type FAQItem = {
  id: string
  question: string
  answer: string
}

export type ContactChannel = {
  label: string
  value: string
  href: string
}
