'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PRODUCT_CATEGORIES, ProductCategory } from '@/types';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (product: {
    name: string;
    quantity: string;
    category: ProductCategory;
    expiryDate: string;
  }) => void;
}

export function AddProductModal({ isOpen, onClose, onAdd }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState<ProductCategory>('other');
  const [expiryDate, setExpiryDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !expiryDate) return;
    
    setIsLoading(true);
    
    onAdd({
      name: name.trim(),
      quantity: quantity.trim() || '1 шт',
      category,
      expiryDate,
    });
    
    // Reset form
    setName('');
    setQuantity('');
    setCategory('other');
    setExpiryDate('');
    setIsLoading(false);
    onClose();
  };

  // Calculate default expiry date based on category
  const handleCategoryChange = (newCategory: ProductCategory) => {
    setCategory(newCategory);
    const categoryInfo = PRODUCT_CATEGORIES.find(c => c.value === newCategory);
    if (categoryInfo && !expiryDate) {
      const date = new Date();
      date.setDate(date.getDate() + categoryInfo.defaultExpiryDays);
      setExpiryDate(date.toISOString().split('T')[0]);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Добавить продукт</h2>
                <p className="text-green-100 text-sm">Отслеживайте срок годности</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Product Name */}
            <div>
              <Label htmlFor="name">Название продукта *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Например: Помидоры"
                className="mt-1"
                autoFocus
              />
            </div>
            
            {/* Category */}
            <div>
              <Label>Категория</Label>
              <div className="grid grid-cols-4 gap-2 mt-1">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleCategoryChange(cat.value)}
                    className={`p-2 rounded-lg border text-center transition-all ${
                      category === cat.value
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{cat.emoji}</div>
                    <div className="text-xs">{cat.label}</div>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Quantity */}
            <div>
              <Label htmlFor="quantity">Количество</Label>
              <Input
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="Например: 3 шт, 500 г"
                className="mt-1"
              />
            </div>
            
            {/* Expiry Date */}
            <div>
              <Label htmlFor="expiryDate">Дата истечения срока *</Label>
              <Input
                id="expiryDate"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="mt-1"
                min={new Date().toISOString().split('T')[0]}
              />
              {category && (
                <p className="text-xs text-gray-500 mt-1">
                  Рекомендуемый срок для {PRODUCT_CATEGORIES.find(c => c.value === category)?.label}: {' '}
                  {PRODUCT_CATEGORIES.find(c => c.value === category)?.defaultExpiryDays} дней
                </p>
              )}
            </div>
            
            {/* Submit */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Отмена
              </Button>
              <Button
                type="submit"
                disabled={!name || !expiryDate || isLoading}
                className="flex-1 bg-green-500 hover:bg-green-600"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить
                  </>
                )}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
