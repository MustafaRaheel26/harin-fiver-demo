export type Category = 'Starters' | 'Main Course' | 'Breads' | 'Rice' | 'Desserts' | 'Drinks';

export interface Dish {
  id: string;
  name: string;
  category: Category;
  pricePerPerson: number;
  image: string;
  description?: string;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  guestRange: string;
  includedDishes: string[]; // IDs of dishes
}

export interface AdminSettings {
  seasonalDiscountPercent: number;
  isSeasonalOfferEnabled: boolean;
  isPromotionsEnabled: boolean;
}

export interface QuoteRequest {
  eventSize: '10-20' | '20-50' | '50+';
  selectedDishIds: string[];
  isSeasonalOfferApplied: boolean;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    eventDate: string;
    notes: string;
  };
}
