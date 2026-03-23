'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  ChefHat, 
  Leaf, 
  TrendingUp, 
  AlertTriangle,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import { AddProductModal } from '@/components/AddProductModal';
import { RecipeGenerator } from '@/components/RecipeGenerator';
import { ImpactDashboard } from '@/components/ImpactDashboard';

export default function Home() {
  const { 
    products, 
    stats, 
    isLoaded, 
    addProduct, 
    removeProduct,
    getExpiringSoonProducts,
    incrementRecipesGenerated 
  } = useProducts();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showRecipes, setShowRecipes] = useState(false);
  const [showImpact, setShowImpact] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on search
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort by expiry date (soonest first)
  const sortedProducts = [...filteredProducts].sort(
    (a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
  );

  const expiringSoon = getExpiringSoonProducts();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Food Waste Savior</h1>
                <p className="text-sm text-gray-500">Спасите продукты от выброса</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowImpact(true)}
                className="hidden sm:flex"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Мой вклад
              </Button>
              <Button
                size="sm"
                onClick={() => setIsAddModalOpen(true)}
                className="bg-green-500 hover:bg-green-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Добавить продукт
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
          >
            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">{products.length}</div>
                <div className="text-sm text-gray-600">Продуктов</div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className={`bg-white/80 backdrop-blur ${expiringSoon.length > 0 ? 'border-orange-300' : ''}`}>
              <CardContent className="p-4">
                <div className={`text-2xl font-bold ${expiringSoon.length > 0 ? 'text-orange-500' : 'text-green-600'}`}>
                  {expiringSoon.length}
                </div>
                <div className="text-sm text-gray-600">Истекают скоро</div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">{stats.recipesGenerated}</div>
                <div className="text-sm text-gray-600">Рецептов</div>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">{stats.foodSaved.toFixed(1)}кг</div>
                <div className="text-sm text-gray-600">Еды спасено</div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Alert for expiring products */}
        {expiringSoon.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <Card className="bg-orange-50 border-orange-200">
              <CardContent className="p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-orange-900">
                    {expiringSoon.length} {expiringSoon.length === 1 ? 'продукт истекает' : 'продукта истекают'} скоро!
                  </h3>
                  <p className="text-sm text-orange-700 mt-1">
                    Сгенерируйте рецепт, чтобы использовать их прямо сейчас
                  </p>
                  <Button
                    size="sm"
                    onClick={() => setShowRecipes(true)}
                    className="mt-3 bg-orange-500 hover:bg-orange-600"
                  >
                    <ChefHat className="w-4 h-4 mr-2" />
                    Найти рецепт
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Search and Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Поиск продуктов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            onClick={() => setShowRecipes(true)}
            disabled={products.length === 0}
            className="bg-green-500 hover:bg-green-600"
          >
            <ChefHat className="w-4 h-4 mr-2" />
            Сгенерировать рецепт
          </Button>
        </div>

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sortedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onDelete={() => removeProduct(product.id)}
                index={index}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              {searchQuery ? 'Продукты не найдены' : 'Нет продуктов'}
            </h3>
            <p className="text-gray-500 mb-4">
              {searchQuery 
                ? 'Попробуйте изменить поисковый запрос' 
                : 'Добавьте первый продукт, чтобы начать отслеживание'}
            </p>
            {!searchQuery && (
              <Button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-green-500 hover:bg-green-600"
              >
                <Plus className="w-4 h-4 mr-2" />
                Добавить продукт
              </Button>
            )}
          </motion.div>
        )}
      </main>

      {/* Floating Action Button for mobile */}
      <Button
        size="lg"
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg sm:hidden"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* Modals */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addProduct}
      />
      
      <RecipeGenerator
        isOpen={showRecipes}
        onClose={() => setShowRecipes(false)}
        products={expiringSoon.length > 0 ? expiringSoon : products}
        onRecipeGenerated={incrementRecipesGenerated}
      />
      
      <ImpactDashboard
        isOpen={showImpact}
        onClose={() => setShowImpact(false)}
        stats={stats}
      />
    </div>
  );
}
