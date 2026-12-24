import type { Food } from '../types/food'

// Reference values per 100 g from common USDA FoodData Central entries.
export const starterFoods: Food[] = [
  {
    id: 'rice',
    name: 'Basmati rice, cooked',
    calories: 121,
    protein: 3.5,
    carbs: 25.2,
    serving: '100 g',
  },
  {
    id: 'beef',
    name: 'Ground beef, 90% lean, cooked',
    calories: 217,
    protein: 26.1,
    carbs: 0,
    serving: '100 g',
  },
  {
    id: 'chicken',
    name: 'Chicken breast, roasted',
    calories: 165,
    protein: 31,
    carbs: 0,
    serving: '100 g',
  },
  {
    id: 'salmon',
    name: 'Atlantic salmon, cooked',
    calories: 206,
    protein: 22.1,
    carbs: 0,
    serving: '100 g',
  },
  {
    id: 'potato',
    name: 'Potato, baked with skin',
    calories: 93,
    protein: 2.5,
    carbs: 21.15,
    serving: '100 g',
  },
  {
    id: 'egg',
    name: 'Egg, whole, cooked',
    calories: 78,
    protein: 6.3,
    carbs: 0.6,
    serving: '1 serving',
  },
  {
    id: 'yogurt',
    name: 'Greek yogurt, plain, nonfat',
    calories: 59,
    protein: 10.2,
    carbs: 3.6,
    serving: '100 g',
  },
  {
    id: 'fruit',
    name: 'Generic 100 Cal fruit',
    calories: 100,
    protein: 1,
    carbs: 25,
    serving: '100 g',
  },
]
