<script setup lang="ts">
import { ref } from 'vue'
import type { FoodEntry } from '../types/food'

const props = defineProps<{ entry: FoodEntry }>()
const emit = defineEmits<{
  close: []
  save: [
    id: string,
    changes: Pick<
      FoodEntry,
      'name' | 'amount' | 'quantityLabel' | 'calories' | 'protein' | 'carbs'
    >,
  ]
}>()
const form = ref({ name: props.entry.name, amount: props.entry.amount })
const isGramFood = props.entry.serving === 'g'
const startingAmount = Math.max(props.entry.amount, 0.1)
const caloriesPerGram = isGramFood ? props.entry.calories / startingAmount : 0
const proteinPerGram = isGramFood ? props.entry.protein / startingAmount : 0
const carbsPerGram = isGramFood ? props.entry.carbs / startingAmount : 0
const caloriesPerServing = isGramFood
  ? 0
  : props.entry.calories / startingAmount
const proteinPerServing = isGramFood ? 0 : props.entry.protein / startingAmount
const carbsPerServing = isGramFood ? 0 : props.entry.carbs / startingAmount

const calories = () =>
  Math.round(
    form.value.amount * (isGramFood ? caloriesPerGram : caloriesPerServing),
  )
const protein = () =>
  Math.round(
    form.value.amount * (isGramFood ? proteinPerGram : proteinPerServing) * 10,
  ) / 10
const carbs = () =>
  Math.round(
    form.value.amount * (isGramFood ? carbsPerGram : carbsPerServing) * 10,
  ) / 10

const save = () => {
  emit('save', props.entry.id, {
    name: form.value.name,
    amount: form.value.amount,
    quantityLabel: isGramFood
      ? `${form.value.amount} g`
      : `${form.value.amount} × ${props.entry.serving}`,
    calories: calories(),
    protein: protein(),
    carbs: carbs(),
  })
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <section class="sheet edit-sheet">
      <div class="sheet-grabber"></div>
      <div class="sheet-head">
        <div>
          <div class="eyebrow">FOOD DIARY</div>
          <h2>Edit item</h2>
        </div>
        <button
          class="icon-btn close-btn"
          aria-label="Close"
          @click="emit('close')"
        >
          ×
        </button>
      </div>
      <form class="edit-form" @submit.prevent="save">
        <label>Food name<input v-model="form.name" required /></label>
        <label
          >{{ isGramFood ? 'Amount (g)' : `Amount (${props.entry.serving})`
          }}<input
            v-model.number="form.amount"
            type="number"
            min="0.1"
            step="0.1"
            required
        /></label>
        <div class="custom-macros">
          <label
            >Calories<input :value="calories()" type="number" readonly
          /></label>
          <label
            >Protein (g)<input :value="protein()" type="number" readonly
          /></label>
          <label
            >Carbs (g)<input :value="carbs()" type="number" readonly
          /></label>
        </div>
        <button class="save-btn" type="submit">Save changes</button>
      </form>
    </section>
  </div>
</template>
