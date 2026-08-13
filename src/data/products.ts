import type { Product } from '../types/menu'

export const products: Product[] = [
  // Fried Chicken
  {
    id: 'mfc-classic-bucket',
    categoryId: 'fried-chicken',
    name: 'MFC Signature Crispy Chicken Bucket',
    description: 'Freshly fried golden chicken pieces marinated in MFC secret blend of 11 herbs & spices.',
    price: 499,
    image: '/images/fried-chicken-hero.jpg',
    available: true,
    featured: true,
    tags: ['Best Seller', 'Chef Special'],
    variants: [
      {
        id: 'portion-size',
        name: 'Portion Size',
        required: true,
        options: [
          { id: '4-pc', name: '4 Pieces', price: 0, isDefault: true },
          { id: '8-pc', name: '8 Pieces (+₹399)', price: 399 },
          { id: '12-pc', name: '12 Pieces Family Feast (+₹749)', price: 749 },
        ],
      },
      {
        id: 'flavor-type',
        name: 'Flavor / Seasoning',
        required: false,
        options: [
          { id: 'classic-original', name: 'Classic Original', price: 0, isDefault: true },
          { id: 'peri-peri-spicy', name: 'Hot & Spicy Peri Peri (+₹25)', price: 25 },
        ],
      },
    ],
    addons: [
      {
        id: 'dips',
        name: 'Signature Dips & Sauces',
        maxSelect: 3,
        options: [
          { id: 'garlic-mayo', name: 'Garlic Mayo Dip', price: 25 },
          { id: 'spicy-schezwan', name: 'Fiery Schezwan Dip', price: 25 },
          { id: 'cheese-dip', name: 'Melted Cheese Dip', price: 35 },
        ],
      },
      {
        id: 'extras',
        name: 'Add-ons',
        options: [
          { id: 'extra-cheese', name: 'Extra Cheese Slice', price: 30 },
          { id: 'extra-sauce', name: 'Extra Chef Sauce', price: 20 },
        ],
      },
    ],
  },
  {
    id: 'mfc-hot-crispy-strips',
    categoryId: 'fried-chicken',
    name: 'Hot & Spicy Chicken Tenders (6 Pcs)',
    description: 'Boneless 100% chicken breast strips, extra crunchy coating served with garlic dip.',
    price: 289,
    image: '/images/fried-chicken-hero.jpg',
    available: true,
    featured: false,
    tags: ['Boneless', 'Spicy'],
    addons: [
      {
        id: 'dips',
        name: 'Extra Dips',
        options: [
          { id: 'garlic-dip', name: 'Garlic Mayo', price: 25 },
          { id: 'bbq-dip', name: 'Smokey BBQ Dip', price: 30 },
        ],
      },
    ],
  },

  // Burgers
  {
    id: 'mfc-monster-crunch-burger',
    categoryId: 'burgers',
    name: 'MFC Monster Crunch Burger',
    description: 'Giant double crispy chicken patty, double melted cheese, jalapenos, and signature MFC sauce.',
    price: 249,
    image: '/images/chicken-burger.jpg',
    available: true,
    featured: true,
    tags: ['Best Seller', 'Double Patty'],
    variants: [
      {
        id: 'burger-size',
        name: 'Select Size',
        required: true,
        options: [
          { id: 'single-patty', name: 'Single Crisp Patty (-₹50)', price: -50 },
          { id: 'double-patty', name: 'Double Monster Patty (Standard)', price: 0, isDefault: true },
        ],
      },
    ],
    addons: [
      {
        id: 'burger-addons',
        name: 'Customize Burger',
        options: [
          { id: 'extra-cheese-slice', name: 'Extra Cheese Slice', price: 30 },
          { id: 'fried-egg', name: 'Fried Sunny Egg', price: 25 },
          { id: 'extra-sauce', name: 'Extra Sauce Burst', price: 20 },
        ],
      },
    ],
  },
  {
    id: 'mfc-classic-cheesy-burger',
    categoryId: 'burgers',
    name: 'Classic Zinger Chicken Burger',
    description: 'Crispy fried chicken fillet topped with fresh lettuce, mayo, and toasted sesame bun.',
    price: 179,
    image: '/images/chicken-burger.jpg',
    available: true,
    featured: false,
    addons: [
      {
        id: 'cheese-option',
        name: 'Add Cheese',
        options: [
          { id: 'cheese-slice', name: 'Melted Cheddar Slice', price: 30 },
        ],
      },
    ],
  },

  // Wings
  {
    id: 'mfc-fiery-wings-6pc',
    categoryId: 'wings',
    name: 'Fiery Peri-Peri Wings (6 Pcs)',
    description: 'Juicy wings tossed in fiery African Peri-Peri dry rub or glaze.',
    price: 249,
    image: '/images/spicy-wings.jpg',
    available: true,
    featured: true,
    tags: ['Spicy', 'Favorite'],
    variants: [
      {
        id: 'wings-portion',
        name: 'Portion Size',
        required: true,
        options: [
          { id: '6-wings', name: '6 Pieces', price: 0, isDefault: true },
          { id: '12-wings', name: '12 Pieces Jumbo (+₹220)', price: 220 },
        ],
      },
    ],
    addons: [
      {
        id: 'wing-sauce',
        name: 'Extra Dipping Sauce',
        options: [
          { id: 'ranch-dip', name: 'Cool Ranch Dip', price: 30 },
          { id: 'blue-cheese', name: 'Creamy Cheese Dip', price: 35 },
        ],
      },
    ],
  },
  {
    id: 'mfc-honey-bbq-wings',
    categoryId: 'wings',
    name: 'Smokey Honey BBQ Wings (6 Pcs)',
    description: 'Sweet and sticky honey glazed BBQ wings with toasted sesame seeds.',
    price: 259,
    image: '/images/spicy-wings.jpg',
    available: true,
    featured: false,
  },

  // Wraps
  {
    id: 'mfc-crispy-twister-wrap',
    categoryId: 'wraps',
    name: 'MFC Crispy Twister Wrap',
    description: 'Two crispy chicken tenders, shredded lettuce, tomatoes, and spicy pepper mayo wrapped in warm tortilla.',
    price: 199,
    image: '/images/chicken-burger.jpg',
    available: true,
    featured: true,
    tags: ['Fresh Made'],
    addons: [
      {
        id: 'wrap-addons',
        name: 'Extras',
        options: [
          { id: 'extra-cheese', name: 'Extra Cheese Slice', price: 30 },
          { id: 'extra-jalapeno', name: 'Extra Pickled Jalapenos', price: 20 },
        ],
      },
    ],
  },

  // Combos
  {
    id: 'mfc-family-feast-combo',
    categoryId: 'combos',
    name: 'MFC Mega Family Feast Combo',
    description: '8 Pcs Fried Chicken + 2 Zinger Burgers + 1 Large French Fries + 2 Cold Beverages (600ml).',
    price: 999,
    image: '/images/fried-chicken-hero.jpg',
    available: true,
    featured: true,
    tags: ['Mega Saver', 'Family Special'],
    addons: [
      {
        id: 'beverage-choice',
        name: 'Beverage Options',
        options: [
          { id: 'coke', name: '2x Coca Cola (600ml)', price: 0 },
          { id: 'sprite', name: '2x Sprite (600ml)', price: 0 },
          { id: 'thumsup', name: '2x Thums Up (600ml)', price: 0 },
        ],
      },
    ],
  },
  {
    id: 'mfc-solo-hunger-combo',
    categoryId: 'combos',
    name: 'Solo Hunger Box Combo',
    description: '1 Zinger Burger + 2 Pcs Wings + Medium Fries + Cold Drink (250ml).',
    price: 349,
    image: '/images/spicy-wings.jpg',
    available: true,
    featured: false,
  },

  // Sides
  {
    id: 'mfc-peri-peri-fries',
    categoryId: 'sides',
    name: 'Peri-Peri Crinkle Fries (Large)',
    description: 'Crispy crinkle cut golden fries dusted with signature spicy peri-peri seasoning.',
    price: 149,
    image: '/images/spicy-wings.jpg',
    available: true,
    featured: false,
    addons: [
      {
        id: 'fries-dip',
        name: 'Sauce',
        options: [
          { id: 'cheese-sauce', name: 'Warm Cheese Dip', price: 35 },
        ],
      },
    ],
  },
  {
    id: 'mfc-creamy-coleslaw',
    categoryId: 'sides',
    name: 'MFC Fresh Creamy Coleslaw',
    description: 'Chilled freshly shredded cabbage and carrots tossed in sweet house mayonnaise sauce.',
    price: 89,
    image: '/images/fried-chicken-hero.jpg',
    available: true,
    featured: false,
  },

  // Drinks
  {
    id: 'mfc-chilled-cooler',
    categoryId: 'drinks',
    name: 'Chilled Mango Passion Mocktail',
    description: 'Ice-cold tangy mango and passionfruit sparkling mocktail with mint leaves.',
    price: 99,
    image: '/images/chicken-burger.jpg',
    available: true,
    featured: false,
    variants: [
      {
        id: 'drink-size',
        name: 'Size',
        required: true,
        options: [
          { id: 'regular', name: 'Regular (350ml)', price: 0, isDefault: true },
          { id: 'large', name: 'Large (500ml) (+₹40)', price: 40 },
        ],
      },
    ],
  },
  {
    id: 'mfc-chilled-soft-drink',
    categoryId: 'drinks',
    name: 'Soft Drink (Chilled Can)',
    description: 'Choice of Coca-Cola, Thums Up, Sprite or Fanta.',
    price: 60,
    image: '/images/spicy-wings.jpg',
    available: true,
    featured: false,
  },
]
