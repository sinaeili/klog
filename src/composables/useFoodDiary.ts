import { computed, ref, watch } from 'vue'
import { starterFoods } from '../data/starterFoods'
import type { Food, FoodEntry, MacroTotals } from '../types/food'

const FOOD_STORAGE_KEY = 'macro-foods'
const DAYS_STORAGE_KEY = 'macro-days'
const MANUAL_STORAGE_KEY = 'macro-manual-totals'
const goals: MacroTotals = { calories: 2000, protein: 150, carbs: 250 }

const readFoods = (): Food[] => {
  try {
    const saved = localStorage.getItem(FOOD_STORAGE_KEY)
    return saved ? JSON.parse(saved) : starterFoods
  } catch {
    return starterFoods
  }
}

const readDays = (): Record<string, FoodEntry[]> => {
  try {
    return JSON.parse(localStorage.getItem(DAYS_STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

const makeDayKey = (date: Date): string => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const roundOne = (value: number): number => {
  return Math.round(value * 10) / 10
}

export function useFoodDiary() {
  const date = ref(makeDayKey(new Date()))
  const foods = ref<Food[]>(readFoods())
  const entriesByDay = ref<Record<string, FoodEntry[]>>(readDays())
  const manualByDay = ref<
    Record<string, { calories: number; protein: number }>
  >(JSON.parse(localStorage.getItem(MANUAL_STORAGE_KEY) || '{}'))
  const manual = computed(
    () => manualByDay.value[date.value] || { calories: 0, protein: 0 },
  )

  const entries = computed(() => entriesByDay.value[date.value] || [])

  const totals = computed(() =>
    entries.value.reduce<MacroTotals>(
      (sum, item) => ({
        calories: sum.calories + item.calories,
        protein: sum.protein + item.protein,
        carbs: sum.carbs + item.carbs,
      }),
      {
        calories: manual.value.calories,
        protein: manual.value.protein,
        carbs: 0,
      },
    ),
  )

  const formattedDate = computed(() =>
    date.value === makeDayKey(new Date())
      ? 'Today'
      : new Date(`${date.value}T12:00:00`).toLocaleDateString(undefined, {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
  )

  if (!localStorage.getItem(FOOD_STORAGE_KEY)) {
    localStorage.setItem(FOOD_STORAGE_KEY, JSON.stringify(foods.value))
  }
  watch(
    foods,
    (value) => localStorage.setItem(FOOD_STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  )
  watch(
    entriesByDay,
    (value) => localStorage.setItem(DAYS_STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  )
  watch(
    manualByDay,
    (value) => localStorage.setItem(MANUAL_STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  )

  const updateManual = (value: { calories: number; protein: number }) => {
    manualByDay.value[date.value] = value
  }

  const shiftDay = (delta: number) => {
    const next = new Date(`${date.value}T12:00:00`)
    next.setDate(next.getDate() + delta)
    date.value = makeDayKey(next)
  }

  const addFood = (food: Food, amount: number) => {
    const quantity = Math.max(1, Number(amount) || 100)
    const isGramFood = food.serving === '100 g'
    const multiplier = isGramFood ? quantity / 100 : quantity
    const entry: FoodEntry = {
      id: crypto.randomUUID(),
      foodId: food.id,
      name: food.name,
      serving: isGramFood ? 'g' : food.serving,
      amount: quantity,
      quantityLabel: isGramFood
        ? `${quantity} g`
        : `${quantity} × ${food.serving}`,
      calories: Math.round(food.calories * multiplier),
      protein: roundOne(food.protein * multiplier),
      carbs: roundOne(food.carbs * multiplier),
      time: Date.now(),
    }
    entriesByDay.value[date.value] = [...entries.value, entry]
  }

  const addCustomFood = (food: Omit<Food, 'id' | 'custom'>, amount: number) => {
    const customFood: Food = { ...food, id: crypto.randomUUID(), custom: true }
    foods.value = [...foods.value, customFood]
    addFood(customFood, amount)
  }

  const updateFood = (food: Food) => {
    foods.value = foods.value.map((existing) =>
      existing.id === food.id ? food : existing,
    )
  }

  const removeFood = (id: string) => {
    foods.value = foods.value.filter((food) => food.id !== id)
  }

  const removeEntry = (id: string) => {
    entriesByDay.value[date.value] = entries.value.filter(
      (entry) => entry.id !== id,
    )
  }

  const updateEntry = (
    id: string,
    changes: Pick<
      FoodEntry,
      'name' | 'amount' | 'quantityLabel' | 'calories' | 'protein' | 'carbs'
    >,
  ) => {
    entriesByDay.value[date.value] = entries.value.map((entry) =>
      entry.id === id
        ? { ...entry, ...changes, name: changes.name.trim() || entry.name }
        : entry,
    )
  }

  const previousDays = computed(() =>
    Object.entries(entriesByDay.value)
      .filter(([day, dayEntries]) => day < date.value && dayEntries.length > 0)
      .sort(([dayA], [dayB]) => dayB.localeCompare(dayA))
      .map(([day, dayEntries]) => ({
        date: day,
        label: new Date(`${day}T12:00:00`).toLocaleDateString(undefined, {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
        entries: dayEntries,
      })),
  )

  const copyEntriesFrom = (sourceDate: string, entryIds: string[]) => {
    const selected = (entriesByDay.value[sourceDate] || []).filter((entry) =>
      entryIds.includes(entry.id),
    )
    const copies = selected.map((entry, index) => ({
      ...entry,
      id: crypto.randomUUID(),
      time: Date.now() + index,
    }))
    entriesByDay.value[date.value] = [...entries.value, ...copies]
  }

  return {
    date,
    formattedDate,
    foods,
    entries,
    previousDays,
    totals,
    manual,
    updateManual,
    goals,
    shiftDay,
    addFood,
    addCustomFood,
    updateFood,
    removeFood,
    removeEntry,
    updateEntry,
    copyEntriesFrom,
  }
}
