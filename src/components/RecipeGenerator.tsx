'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChefHat, Clock, Users, Sparkles, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product, Recipe } from '@/types';

interface RecipeGeneratorProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onRecipeGenerated: () => void;
}

export function RecipeGenerator({ isOpen, onClose, products, onRecipeGenerated }: RecipeGeneratorProps) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [maxTime, setMaxTime] = useState(30);
  const [error, setError] = useState<string | null>(null);

  const generateRecipe = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: products.slice(0, 5), // Use top 5 expiring products
          difficulty,
          maxTime,
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate recipe');
      }
      
      const data = await response.json();
      setRecipe(data.recipe);
      onRecipeGenerated();
    } catch {
      setError('Не удалось сгенерировать рецепт. Попробуйте еще раз.');
    } finally {
      setIsLoading(false);
    }
  };

  const getDifficultyLabel = (d: string) => {
    switch (d) {
      case 'easy': return 'Просто';
      case 'medium': return 'Средне';
      case 'hard': return 'Сложно';
      default: return d;
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <ChefHat className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Генератор рецептов</h2>
                  <p className="text-orange-100 text-sm">AI поможет использовать ваши продукты</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="p-6">
            {!recipe ? (
              <div className="space-y-6">
                {/* Products to use */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Будут использованы продукты:</h3>
                  <div className="flex flex-wrap gap-2">
                    {products.slice(0, 5).map((product) => (
                      <span
                        key={product.id}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-green-100 text-green-700"
                      >
                        {product.name}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Preferences */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Сложность
                    </label>
                    <div className="flex gap-2">
                      {(['easy', 'medium', 'hard'] as const).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDifficulty(d)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm border transition-all ${
                            difficulty === d
                              ? 'border-orange-500 bg-orange-50 text-orange-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {getDifficultyLabel(d)}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Время приготовления
                    </label>
                    <div className="flex gap-2">
                      {[15, 30, 60].map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setMaxTime(time)}
                          className={`flex-1 py-2 px-3 rounded-lg text-sm border transition-all ${
                            maxTime === time
                              ? 'border-orange-500 bg-orange-50 text-orange-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          до {time} мин
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Error */}
                {error && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">{error}</span>
                  </div>
                )}
                
                {/* Generate Button */}
                <Button
                  onClick={generateRecipe}
                  disabled={isLoading || products.length === 0}
                  className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-lg"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Сгенерировать рецепт
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Recipe Header */}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{recipe.title}</h3>
                  <p className="text-gray-600">{recipe.description}</p>
                  
                  <div className="flex justify-center gap-4 mt-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                      <Clock className="w-4 h-4" />
                      {recipe.prepTime} мин
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
                      <Users className="w-4 h-4" />
                      {recipe.servings} порций
                    </span>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${
                      recipe.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                      recipe.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {getDifficultyLabel(recipe.difficulty)}
                    </span>
                  </div>
                </div>
                
                {/* Ingredients */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Ингредиенты:</h4>
                  <div className="space-y-2">
                    {recipe.ingredients.map((ing, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          ing.isAvailable 
                            ? ing.isExpiringSoon 
                              ? 'bg-orange-50 border border-orange-200' 
                              : 'bg-green-50 border border-green-200'
                            : 'bg-gray-50 border border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {ing.isAvailable ? (
                            <Check className={`w-5 h-5 ${ing.isExpiringSoon ? 'text-orange-500' : 'text-green-500'}`} />
                          ) : (
                            <span className="w-5 h-5 rounded-full border-2 border-gray-300" />
                          )}
                          <span className={ing.isAvailable ? 'text-gray-900' : 'text-gray-500'}>
                            {ing.name}
                          </span>
                          {ing.isExpiringSoon && (
                            <span className="text-xs text-orange-600 font-medium">(истекает скоро)</span>
                          )}
                        </div>
                        <span className="text-sm text-gray-600">{ing.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Instructions */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Приготовление:</h4>
                  <div className="space-y-3">
                    {recipe.instructions.map((step, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                          {idx + 1}
                        </div>
                        <p className="text-gray-700 pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setRecipe(null)}
                    className="flex-1"
                  >
                    Другой рецепт
                  </Button>
                  <Button
                    onClick={onClose}
                    className="flex-1 bg-green-500 hover:bg-green-600"
                  >
                    Готово!
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
