'use client';

import { useState, useEffect } from 'react';
import { Product, ImpactStats } from '@/types';

const PRODUCTS_KEY = 'fws_products';
const STATS_KEY = 'fws_stats';

const defaultStats: ImpactStats = {
  foodSaved: 0,
  moneySaved: 0,
  co2Prevented: 0,
  recipesGenerated: 0,
  streakDays: 0,
};

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<ImpactStats>(defaultStats);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem(PRODUCTS_KEY);
    const savedStats = localStorage.getItem(STATS_KEY);
    
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    }
  }, [products, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    }
  }, [stats, isLoaded]);

  const addProduct = (product: Omit<Product, 'id' | 'dateAdded'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const removeProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, ...updates } : p
    ));
  };

  const getExpiringProducts = (days: number = 3) => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() + days);
    
    return products
      .filter(p => new Date(p.expiryDate) <= cutoff)
      .sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime());
  };

  const getExpiringSoonProducts = () => {
    const today = new Date();
    const threeDays = new Date();
    threeDays.setDate(today.getDate() + 3);
    
    return products.filter(p => {
      const expiry = new Date(p.expiryDate);
      return expiry <= threeDays && expiry >= today;
    });
  };

  const incrementRecipesGenerated = () => {
    setStats(prev => ({
      ...prev,
      recipesGenerated: prev.recipesGenerated + 1,
      foodSaved: prev.foodSaved + 0.5,
      moneySaved: prev.moneySaved + 3,
      co2Prevented: prev.co2Prevented + 1.5,
    }));
  };

  return {
    products,
    stats,
    isLoaded,
    addProduct,
    removeProduct,
    updateProduct,
    getExpiringProducts,
    getExpiringSoonProducts,
    incrementRecipesGenerated,
  };
}
