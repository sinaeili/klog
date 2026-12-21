<script setup lang="ts">
import { ref } from 'vue'
import type { FoodEntry } from '../types/food'

const props = defineProps<{ entry: FoodEntry }>()
const emit = defineEmits<{
  close: []
  save: [id: string, changes: Pick<FoodEntry, 'name' | 'quantityLabel' | 'calories' | 'protein' | 'carbs'>]
}>()
const form = ref({
  name: props.entry.name,
  quantityLabel: props.entry.quantityLabel || `${props.entry.amount} × ${props.entry.serving}`,
  calories: props.entry.calories,
  protein: props.entry.protein,
  carbs: props.entry.carbs,
})

const save = () => {
  emit('save', props.entry.id, {
    name: form.value.name,
    quantityLabel: form.value.quantityLabel,
    calories: Math.max(0, Number(form.value.calories) || 0),
    protein: Math.max(0, Number(form.value.protein) || 0),
    carbs: Math.max(0, Number(form.value.carbs) || 0),
  })
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <section class="sheet edit-sheet">
      <div class="sheet-grabber"></div>
      <div class="sheet-head"><div><div class="eyebrow">FOOD DIARY</div><h2>Edit item</h2></div><button class="icon-btn close-btn" aria-label="Close" @click="emit('close')">×</button></div>
      <form class="edit-form" @submit.prevent="save">
        <label>Food name<input v-model="form.name" required></label>
        <label>Amount / serving<input v-model="form.quantityLabel" required placeholder="e.g. 150 g or 1 serving"></label>
        <div class="custom-macros">
          <label>Calories<input v-model.number="form.calories" type="number" min="0" step="1" required></label>
          <label>Protein (g)<input v-model.number="form.protein" type="number" min="0" step="0.1" required></label>
          <label>Carbs (g)<input v-model.number="form.carbs" type="number" min="0" step="0.1" required></label>
        </div>
        <button class="save-btn" type="submit">Save changes</button>
      </form>
    </section>
  </div>
</template>
