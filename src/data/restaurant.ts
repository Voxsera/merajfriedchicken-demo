import type { ContactChannel, FAQItem, NavItem } from '../types/content'

export const restaurant = {
  name: 'Miraj Fried Chicken',
  shortName: 'MFC',
  neighborhood: 'Kishan Bagh',
  city: 'Hyderabad',
  tagline: 'Golden, extra crispy signature fried chicken & juicy burgers.',
  heroHeadline: 'Freshly Fried. Extra Crunchy. Always Hot.',
  heroCopy:
    'Experience Hyderabad’s favorite crispy fried chicken, tender juicy burgers, spicy wings, and family feast buckets. Made fresh to order with 100% Halal chicken and secret spice marinades.',
  aboutTitle: 'Serving Kishan Bagh with Unmatched Taste & Quality.',
  aboutCopy:
    'Miraj Fried Chicken was founded with a passion for delivering premium quality, golden crispy fried chicken and handcrafted burgers. Every piece is freshly hand-breaded, deep-fried to perfection, and served scalding hot for Dine-in, Takeaway, and Express Delivery.',
  address: 'Main Road, Kishan Bagh, Near Grand Mosque, Hyderabad, Telangana 500064',
  phone: '+91 98765 43210',
  openingHours: [
    'Monday to Sunday: 11:00 AM - 11:30 PM',
  ],
  mapEmbedLabel: 'Miraj Fried Chicken Location, Kishan Bagh',
  mapUrl: 'https://maps.google.com/?q=Kishan+Bagh+Hyderabad',
  social: {
    instagram: 'https://instagram.com/mirajfriedchicken',
    whatsapp: 'https://wa.me/919876543210',
  },
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About Us', href: '/about' },
  { label: 'FAQs', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export const contactChannels: ContactChannel[] = [
  {
    label: 'Address',
    value: restaurant.address,
    href: restaurant.mapUrl,
  },
  {
    label: 'Phone',
    value: restaurant.phone,
    href: `tel:${restaurant.phone.replace(/\s+/g, '')}`,
  },
  {
    label: 'Instagram',
    value: '@mirajfriedchicken',
    href: restaurant.social.instagram,
  },
  {
    label: 'WhatsApp',
    value: '+91 98765 43210',
    href: restaurant.social.whatsapp,
  },
]

export const faqs: FAQItem[] = [
  {
    id: 'ordering',
    question: 'How can I place an online food order?',
    answer:
      'You can easily browse our digital menu at /menu, select your favorite chicken buckets or burgers, customize your add-ons, and checkout directly for Delivery, Dine-in, or Takeaway without creating an account.',
  },
  {
    id: 'halal',
    question: 'Is all chicken served 100% Halal?',
    answer:
      'Yes! At Miraj Fried Chicken, 100% of our chicken is fresh, ethically sourced, and strictly certified Halal.',
  },
  {
    id: 'delivery',
    question: 'Do you deliver in Kishan Bagh and nearby areas?',
    answer:
      'Yes, we offer express hot delivery across Kishan Bagh, Bahadurpura, Falaknuma, and surrounding Hyderabad neighborhoods.',
  },
  {
    id: 'dine-in',
    question: 'Can I order from my table when dining in?',
    answer:
      'Absolutely! Scan the QR code on your dining table to open our digital menu, enter your table number at checkout, and your food will be served directly to your table.',
  },
]
