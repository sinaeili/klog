<script setup lang="ts">
import type { FoodEntry } from '../types/food'

defineProps<{ entries: FoodEntry[] }>()
const emit = defineEmits<{
  remove: [id: string]
  edit: [id: string]
  add: []
}>()
</script>

<template>
  <div v-if="entries.length" class="food-list">
    <article
      v-for="item in entries"
      :key="item.id"
      class="food-item"
      @click="emit('edit', item.id)"
    >
      <div>|</div>
      <div class="food-info">
        <strong>{{ item.name }}</strong><span
          >{{ item.quantityLabel || `${item.amount} × ${item.serving}` }}
          <i>·</i> {{ item.protein }}g protein <i>·</i> {{ item.carbs }}g
          carbs</span
        >
      </div>
      <div class="food-cals">
        <b>{{ item.calories }}</b><small>kcal</small>
      </div>
      <button
        class="remove-btn"
        :aria-label="`Remove ${item.name}`"
        @click="emit('remove', item.id)"
      >
        ×
      </button>
    </article>
  </div>
  <div v-else class="empty">
    <div class="empty-icon">+</div>
    <strong>No food logged yet</strong
    ><span>Add something to start tracking your day.</span>
    <button @click="emit('add')">Add your first food</button>
  </div>
</template>
