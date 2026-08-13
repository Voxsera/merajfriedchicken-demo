import type { Category } from '../types/menu'

export const categories: Category[] = [
  {
    id: 'fried-chicken',
    name: 'Fried Chicken',
    slug: 'fried-chicken',
    description: 'Golden, extra crispy signature fried chicken seasoned with authentic herbs and spices.',
    displayOrder: 1,
  },
  {
    id: 'burgers',
    name: 'Burgers',
    slug: 'burgers',
    description: 'Juicy chicken burgers loaded with fresh veggies, cheese slice, and signature sauces.',
    displayOrder: 2,
  },
  {
    id: 'wings',
    name: 'Wings',
    slug: 'wings',
    description: 'Crispy glazed and spiced chicken wings tossed in gourmet sauces.',
    displayOrder: 3,
  },
  {
    id: 'wraps',
    name: 'Wraps',
    slug: 'wraps',
    description: 'Warm tortilla wraps packed with crispy chicken tenders, lettuce, and mayo.',
    displayOrder: 4,
  },
  {
    id: 'combos',
    name: 'Combos',
    slug: 'combos',
    description: 'Value feast buckets and meal deals perfect for sharing with family and friends.',
    displayOrder: 5,
  },
  {
    id: 'sides',
    name: 'Sides',
    slug: 'sides',
    description: 'Crispy french fries, garlic dips, coleslaw, and hot appetizers.',
    displayOrder: 6,
  },
  {
    id: 'drinks',
    name: 'Drinks',
    slug: 'drinks',
    description: 'Refreshing ice cold beverages, mocktails, and soft drinks.',
    displayOrder: 7,
  },
]
