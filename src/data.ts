import { Dish, Package } from './types';

export const INITIAL_DISHES: Dish[] = [
  // Starters
  { id: 's1', name: 'Vegetable Samosas', category: 'Starters', pricePerPerson: 4.50, image: 'https://picsum.photos/seed/samosa/400/300' },
  { id: 's2', name: 'Chicken Tikka Skewers', category: 'Starters', pricePerPerson: 6.50, image: 'https://picsum.photos/seed/chicken-tikka/400/300' },
  { id: 's3', name: 'Onion Bhaji', category: 'Starters', pricePerPerson: 4.00, image: 'https://picsum.photos/seed/bhaji/400/300' },
  
  // Main Course
  { id: 'm1', name: 'Butter Chicken', category: 'Main Course', pricePerPerson: 12.50, image: 'https://picsum.photos/seed/butter-chicken/400/300' },
  { id: 'm2', name: 'Lamb Rogan Josh', category: 'Main Course', pricePerPerson: 14.50, image: 'https://picsum.photos/seed/rogan-josh/400/300' },
  { id: 'm3', name: 'Paneer Makhani', category: 'Main Course', pricePerPerson: 11.50, image: 'https://picsum.photos/seed/paneer/400/300' },
  
  // Breads
  { id: 'b1', name: 'Garlic Naan', category: 'Breads', pricePerPerson: 2.50, image: 'https://picsum.photos/seed/naan/400/300' },
  { id: 'b2', name: 'Peshawari Naan', category: 'Breads', pricePerPerson: 3.50, image: 'https://picsum.photos/seed/peshawari/400/300' },
  
  // Rice
  { id: 'r1', name: 'Saffron Pilau Rice', category: 'Rice', pricePerPerson: 3.00, image: 'https://picsum.photos/seed/rice/400/300' },
  { id: 'r2', name: 'Vegetable Biryani', category: 'Rice', pricePerPerson: 5.50, image: 'https://picsum.photos/seed/biryani/400/300' },
  
  // Desserts
  { id: 'd1', name: 'Gulab Jamun', category: 'Desserts', pricePerPerson: 4.50, image: 'https://picsum.photos/seed/gulab/400/300' },
  { id: 'd2', name: 'Mango Kulfi', category: 'Desserts', pricePerPerson: 5.00, image: 'https://picsum.photos/seed/kulfi/400/300' },
  
  // Drinks
  { id: 'dr1', name: 'Mango Lassi', category: 'Drinks', pricePerPerson: 3.50, image: 'https://picsum.photos/seed/lassi/400/300' },
  { id: 'dr2', name: 'Masala Chai', category: 'Drinks', pricePerPerson: 2.50, image: 'https://picsum.photos/seed/chai/400/300' },
];

export const INITIAL_PACKAGES: Package[] = [
  {
    id: 'p1',
    name: 'Small Event Package',
    description: 'Perfect for intimate gatherings and small family celebrations.',
    basePrice: 25.00,
    guestRange: '10-20',
    includedDishes: ['s1', 'm1', 'b1', 'r1', 'd1']
  },
  {
    id: 'p2',
    name: 'Medium Event Package',
    description: 'Ideal for corporate lunches and medium-sized birthday parties.',
    basePrice: 35.00,
    guestRange: '20-50',
    includedDishes: ['s1', 's2', 'm1', 'm3', 'b1', 'r1', 'd2', 'dr1']
  },
  {
    id: 'p3',
    name: 'Large Event Package',
    description: 'The ultimate feast for weddings and large community events.',
    basePrice: 45.00,
    guestRange: '50+',
    includedDishes: ['s1', 's2', 's3', 'm1', 'm2', 'm3', 'b1', 'b2', 'r1', 'r2', 'd1', 'd2', 'dr1', 'dr2']
  }
];
