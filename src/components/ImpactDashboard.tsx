'use client';

import { motion } from 'framer-motion';
import { X, Leaf, DollarSign, Cloud, ChefHat, Trophy, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ImpactStats } from '@/types';

interface ImpactDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  stats: ImpactStats;
}

export function ImpactDashboard({ isOpen, onClose, stats }: ImpactDashboardProps) {
  if (!isOpen) return null;

  // Calculate equivalent impacts
  const mealsSaved = Math.floor(stats.foodSaved * 3); // ~3 meals per kg
  const moneySavedRounded = Math.floor(stats.moneySaved);
  const co2Saved = (stats.co2Prevented).toFixed(1);

  const achievements = [
    {
      icon: ChefHat,
      title: 'Шеф-повар',
      description: 'Сгенерировали первый рецепт',
      unlocked: stats.recipesGenerated >= 1,
      color: 'bg-orange-500',
    },
    {
      icon: Leaf,
      title: 'Эко-воин',
      description: 'Спасли 5 кг еды',
      unlocked: stats.foodSaved >= 5,
      color: 'bg-green-500',
    },
    {
      icon: DollarSign,
      title: 'Экономный',
      description: 'Сэкономили $50',
      unlocked: stats.moneySaved >= 50,
      color: 'bg-blue-500',
    },
    {
      icon: Cloud,
      title: 'Защитник климата',
      description: 'Предотвратили 20 кг CO2',
      unlocked: stats.co2Prevented >= 20,
      color: 'bg-sky-500',
    },
    {
      icon: Trophy,
      title: 'Мастер экономии',
      description: 'Сгенерировали 20 рецептов',
      unlocked: stats.recipesGenerated >= 20,
      color: 'bg-yellow-500',
    },
    {
      icon: TrendingUp,
      title: 'Серийный борец',
      description: 'Спасли 25 кг еды',
      unlocked: stats.foodSaved >= 25,
      color: 'bg-purple-500',
    },
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalAchievements = achievements.length;

  return (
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
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Ваш вклад</h2>
                <p className="text-green-100 text-sm">Спасибо за заботу о планете!</p>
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
        
        <div className="p-6 space-y-6">
          {/* Main Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-700">{stats.foodSaved.toFixed(1)} кг</div>
                    <div className="text-sm text-green-600">Еды спасено</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  Это примерно {mealsSaved} порций еды!
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-50 to-sky-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-700">${moneySavedRounded}</div>
                    <div className="text-sm text-blue-600">Сэкономлено</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  Деньги, которые не ушли в мусор!
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-sky-50 to-cyan-50 border-sky-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center">
                    <Cloud className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-sky-700">{co2Saved} кг</div>
                    <div className="text-sm text-sky-600">CO2 предотвращено</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  Эквивалентно {Math.floor(stats.co2Prevented / 20)} поездкам на авто
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                    <ChefHat className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-700">{stats.recipesGenerated}</div>
                    <div className="text-sm text-orange-600">Рецептов создано</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  Новые блюда из остатков!
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Achievements Progress */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Достижения</h3>
              <span className="text-sm text-gray-500">
                {unlockedCount} из {totalAchievements}
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / totalAchievements) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
              />
            </div>
          </div>
          
          {/* Achievements Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-3 rounded-xl border-2 transition-all ${
                  achievement.unlocked
                    ? `border-transparent bg-gradient-to-br ${achievement.color} text-white`
                    : 'border-gray-200 bg-gray-50 text-gray-400'
                }`}
              >
                <div className="flex flex-col items-center text-center">
                  <achievement.icon className={`w-8 h-8 mb-2 ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`} />
                  <div className="font-semibold text-sm">{achievement.title}</div>
                  <div className={`text-xs mt-1 ${achievement.unlocked ? 'text-white/80' : 'text-gray-400'}`}>
                    {achievement.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Motivational Message */}
          {unlockedCount === 0 && (
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <p className="text-gray-600">
                Начните добавлять продукты и генерировать рецепты, чтобы получать достижения!
              </p>
            </div>
          )}
          
          {unlockedCount === totalAchievements && (
            <div className="text-center p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white">
              <Trophy className="w-8 h-8 mx-auto mb-2" />
              <p className="font-semibold">Поздравляем! Вы настоящий герой борьбы с пищевыми отходами!</p>
            </div>
          )}
          
          <Button
            onClick={onClose}
            className="w-full bg-green-500 hover:bg-green-600"
          >
            Продолжить спасать продукты!
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
