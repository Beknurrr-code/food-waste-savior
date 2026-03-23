export interface Product {
  id: string;
  name: string;
  quantity: string;
  category: ProductCategory;
  expiryDate: string;
  dateAdded: string;
  imageUrl?: string;
}

export type ProductCategory = 
  | 'vegetables' 
  | 'fruits' 
  | 'meat' 
  | 'dairy' 
  | 'grains' 
  | 'spices' 
  | 'other';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  prepTime: number;
  difficulty: 'easy' | 'medium' | 'hard';
  servings: number;
  imageUrl?: string;
  usedProducts: string[];
}

export interface RecipeIngredient {
  name: string;
  amount: string;
  isAvailable: boolean;
  isExpiringSoon: boolean;
}

export interface ImpactStats {
  foodSaved: number;
  moneySaved: number;
  co2Prevented: number;
  recipesGenerated: number;
  streakDays: number;
}

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string; emoji: string; defaultExpiryDays: number }[] = [
  { value: 'vegetables', label: 'Овощи', emoji: '🥬', defaultExpiryDays: 7 },
  { value: 'fruits', label: 'Фрукты', emoji: '🍎', defaultExpiryDays: 5 },
  { value: 'meat', label: 'Мясо', emoji: '🥩', defaultExpiryDays: 3 },
  { value: 'dairy', label: 'Молочные', emoji: '🥛', defaultExpiryDays: 7 },
  { value: 'grains', label: 'Крупы', emoji: '🌾', defaultExpiryDays: 365 },
  { value: 'spices', label: 'Специи', emoji: '🌶️', defaultExpiryDays: 180 },
  { value: 'other', label: 'Другое', emoji: '📦', defaultExpiryDays: 14 },
];
