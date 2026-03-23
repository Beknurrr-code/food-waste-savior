import { NextRequest, NextResponse } from 'next/server';
import { Product } from '@/types';

interface RecipeRequest {
  products: Product[];
  dietaryRestrictions?: string[];
  maxTime?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
}

// Using free LLM APIs through OpenRouter or similar
// In production, you'd use your own API keys
const FALLBACK_RECIPES = [
  {
    title: 'Овощное рагу',
    description: 'Простое и вкусное рагу из доступных овощей',
    prepTime: 30,
    difficulty: 'easy',
    servings: 4,
    ingredients: [
      { name: 'Картофель', amount: '3 шт', isAvailable: true, isExpiringSoon: false },
      { name: 'Морковь', amount: '2 шт', isAvailable: true, isExpiringSoon: true },
      { name: 'Лук', amount: '1 шт', isAvailable: true, isExpiringSoon: false },
      { name: 'Подсолнечное масло', amount: '2 ст.л.', isAvailable: false, isExpiringSoon: false },
      { name: 'Соль и перец', amount: 'по вкусу', isAvailable: false, isExpiringSoon: false },
    ],
    instructions: [
      'Нарежьте все овощи кубиками',
      'Обжарьте лук на масле до золотистого цвета',
      'Добавьте морковь и картофель',
      'Тушите на среднем огне 20 минут',
      'Посолите и поперчите по вкусу',
    ],
  },
  {
    title: 'Фруктовый салат',
    description: 'Освежающий салат из спелых фруктов',
    prepTime: 15,
    difficulty: 'easy',
    servings: 2,
    ingredients: [
      { name: 'Яблоки', amount: '2 шт', isAvailable: true, isExpiringSoon: true },
      { name: 'Груши', amount: '1 шт', isAvailable: true, isExpiringSoon: true },
      { name: 'Апельсин', amount: '1 шт', isAvailable: false, isExpiringSoon: false },
      { name: 'Мед', amount: '1 ч.л.', isAvailable: false, isExpiringSoon: false },
    ],
    instructions: [
      'Нарежьте фрукты кусочками',
      'Смешайте в большой миске',
      'Полейте медом',
      'Подавайте сразу',
    ],
  },
  {
    title: 'Яичница с овощами',
    description: 'Быстрый завтрак или ужин',
    prepTime: 10,
    difficulty: 'easy',
    servings: 1,
    ingredients: [
      { name: 'Яйца', amount: '2 шт', isAvailable: false, isExpiringSoon: false },
      { name: 'Помидоры', amount: '1 шт', isAvailable: true, isExpiringSoon: true },
      { name: 'Перец', amount: '0.5 шт', isAvailable: true, isExpiringSoon: true },
      { name: 'Сыр', amount: '30г', isAvailable: true, isExpiringSoon: true },
      { name: 'Масло', amount: '1 ст.л.', isAvailable: false, isExpiringSoon: false },
    ],
    instructions: [
      'Нарежьте овощи кубиками',
      'Обжарьте на масле 3 минуты',
      'Вбейте яйца',
      'Посыпьте тертым сыром',
      'Готовьте до готовности яиц',
    ],
  },
  {
    title: 'Тушеные овощи с рисом',
    description: 'Питательное блюдо из овощей и крупы',
    prepTime: 25,
    difficulty: 'medium',
    servings: 3,
    ingredients: [
      { name: 'Рис', amount: '1 стакан', isAvailable: true, isExpiringSoon: false },
      { name: 'Брокколи', amount: '200г', isAvailable: true, isExpiringSoon: true },
      { name: 'Морковь', amount: '1 шт', isAvailable: true, isExpiringSoon: true },
      { name: 'Лук', amount: '1 шт', isAvailable: true, isExpiringSoon: false },
      { name: 'Соевый соус', amount: '2 ст.л.', isAvailable: false, isExpiringSoon: false },
    ],
    instructions: [
      'Отварите рис согласно инструкции',
      'Нарежьте овощи',
      'Обжарьте лук до прозрачности',
      'Добавьте остальные овощи и тушите 10 минут',
      'Смешайте с рисом и соевым соусом',
    ],
  },
  {
    title: 'Омлет с сыром',
    description: 'Классический омлет для использования молочных продуктов',
    prepTime: 10,
    difficulty: 'easy',
    servings: 1,
    ingredients: [
      { name: 'Яйца', amount: '3 шт', isAvailable: false, isExpiringSoon: false },
      { name: 'Молоко', amount: '50мл', isAvailable: true, isExpiringSoon: true },
      { name: 'Сыр', amount: '50г', isAvailable: true, isExpiringSoon: true },
      { name: 'Масло', amount: '1 ст.л.', isAvailable: false, isExpiringSoon: false },
      { name: 'Соль', amount: 'щепотка', isAvailable: false, isExpiringSoon: false },
    ],
    instructions: [
      'Взбейте яйца с молоком и солью',
      'Разогрейте сковороду с маслом',
      'Вылейте яичную смесь',
      'Посыпьте тертым сыром',
      'Сверните омлет пополам когда сыр расплавится',
    ],
  },
];

export async function POST(request: NextRequest) {
  try {
    const body: RecipeRequest = await request.json();
    const { products, maxTime = 60, difficulty = 'easy' } = body;

    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: 'Необходимо указать продукты' },
        { status: 400 }
      );
    }

    // Sort products by expiry date (closest first)
    const sortedProducts = [...products].sort(
      (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
    );

    // Filter recipes based on difficulty and time
    const suitableRecipes = FALLBACK_RECIPES.filter(
      r => r.prepTime <= maxTime && r.difficulty === difficulty
    );

    // Select a recipe and adapt it to available products
    const selectedRecipe = suitableRecipes[Math.floor(Math.random() * suitableRecipes.length)] || FALLBACK_RECIPES[0];
    
    // Mark ingredients as available/expiring based on user's products
    const adaptedIngredients = selectedRecipe.ingredients.map(ing => {
      const matchingProduct = sortedProducts.find(p => 
        p.name.toLowerCase().includes(ing.name.toLowerCase()) ||
        ing.name.toLowerCase().includes(p.name.toLowerCase())
      );
      
      if (matchingProduct) {
        const daysUntilExpiry = Math.ceil(
          (new Date(matchingProduct.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
        );
        return {
          ...ing,
          isAvailable: true,
          isExpiringSoon: daysUntilExpiry <= 3,
        };
      }
      return ing;
    });

    // Add missing ingredients note
    const missingIngredients = adaptedIngredients.filter(i => !i.isAvailable);
    
    const recipe = {
      id: Date.now().toString(),
      title: selectedRecipe.title,
      description: selectedRecipe.description,
      ingredients: adaptedIngredients,
      instructions: selectedRecipe.instructions,
      prepTime: selectedRecipe.prepTime,
      difficulty: selectedRecipe.difficulty,
      servings: selectedRecipe.servings,
      usedProducts: sortedProducts.slice(0, 3).map(p => p.name),
      missingIngredients: missingIngredients.map(i => i.name),
    };

    return NextResponse.json({ recipe });
  } catch (error) {
    console.error('Error generating recipe:', error);
    return NextResponse.json(
      { error: 'Ошибка при генерации рецепта' },
      { status: 500 }
    );
  }
}
