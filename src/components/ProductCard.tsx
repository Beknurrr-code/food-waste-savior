'use client';

import { motion } from 'framer-motion';
import { Trash2, AlertTriangle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Product, PRODUCT_CATEGORIES } from '@/types';

interface ProductCardProps {
  product: Product;
  onDelete: () => void;
  index: number;
}

export function ProductCard({ product, onDelete, index }: ProductCardProps) {
  const category = PRODUCT_CATEGORIES.find(c => c.value === product.category);
  
  const daysUntilExpiry = Math.ceil(
    (new Date(product.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );
  
  const isExpired = daysUntilExpiry < 0;
  const isExpiringSoon = daysUntilExpiry <= 3 && daysUntilExpiry >= 0;
  const isExpiringVerySoon = daysUntilExpiry <= 1 && daysUntilExpiry >= 0;
  
  const getStatusColor = () => {
    if (isExpired) return 'bg-red-500';
    if (isExpiringVerySoon) return 'bg-red-500';
    if (isExpiringSoon) return 'bg-orange-500';
    if (daysUntilExpiry <= 7) return 'bg-yellow-500';
    return 'bg-green-500';
  };
  
  const getStatusText = () => {
    if (isExpired) return `Просрочено ${Math.abs(daysUntilExpiry)} дн.`;
    if (isExpiringVerySoon) return daysUntilExpiry === 0 ? 'Истекает сегодня!' : 'Истекает завтра!';
    if (isExpiringSoon) return `${daysUntilExpiry} дн. осталось`;
    return `${daysUntilExpiry} дн.`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className={`group relative overflow-hidden transition-all hover:shadow-lg ${
        isExpired ? 'border-red-300 bg-red-50/50' : 
        isExpiringSoon ? 'border-orange-300' : ''
      }`}>
        {/* Status bar */}
        <div className={`h-1 ${getStatusColor()}`} />
        
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                {category?.emoji || '📦'}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.quantity}</p>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onDelete}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-red-500"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
              {category?.label || product.category}
            </span>
            
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isExpired ? 'bg-red-100 text-red-700' :
              isExpiringVerySoon ? 'bg-red-100 text-red-700' :
              isExpiringSoon ? 'bg-orange-100 text-orange-700' :
              daysUntilExpiry <= 7 ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {(isExpired || isExpiringSoon) && <AlertTriangle className="w-3 h-3" />}
              <Clock className="w-3 h-3" />
              {getStatusText()}
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="mt-3">
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(0, Math.min(100, (daysUntilExpiry / 14) * 100))}%` }}
                transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
                className={`h-full rounded-full ${getStatusColor()}`}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
