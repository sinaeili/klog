export type Food = {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  serving: string
  custom?: boolean
}

export type FoodEntry = {
  id: string
  foodId: string
  name: string
  calories: number
  protein: number
  carbs: number
  serving: string
  amount: number
  quantityLabel?: string
  time: number
}

export type MacroTotals = Pick<Food, 'calories' | 'protein' | 'carbs'>
