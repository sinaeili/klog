<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { FoodEntry } from '../types/food'

type PreviousDay = { date: string; label: string; entries: FoodEntry[] }
const props = defineProps<{ days: PreviousDay[]; targetLabel: string }>()
const emit = defineEmits<{
  close: []
  copy: [sourceDate: string, entryIds: string[]]
}>()
const sourceDate = ref(props.days[0]?.date || '')
const selectedIds = ref<string[]>([])
const sourceDay = computed(() =>
  props.days.find((day) => day.date === sourceDate.value),
)
const allSelected = computed(
  () =>
    !!sourceDay.value?.entries.length &&
    selectedIds.value.length === sourceDay.value.entries.length,
)

watch(sourceDate, () => {
  selectedIds.value = []
})

const toggleAll = () => {
  selectedIds.value = allSelected.value
    ? []
    : sourceDay.value?.entries.map((entry) => entry.id) || []
}

const copySelected = () => {
  if (sourceDate.value && selectedIds.value.length)
    emit('copy', sourceDate.value, selectedIds.value)
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <section class="sheet copy-sheet">
      <div class="sheet-grabber"></div>
      <div class="sheet-head">
        <div>
          <div class="eyebrow">COPY FOOD DIARY</div>
          <h2>Copy to {{ targetLabel }}</h2>
        </div>
        <button
          class="icon-btn close-btn"
          aria-label="Close"
          @click="emit('close')"
        >
          ×
        </button>
      </div>
      <template v-if="days.length">
        <label class="copy-day-label"
          >Copy from
          <select v-model="sourceDate" class="copy-day-select">
            <option v-for="day in days" :key="day.date" :value="day.date">
              {{ day.label }}
            </option>
          </select>
        </label>
        <div v-if="sourceDay" class="copy-items-head">
          <span
            >{{ selectedIds.length }} of
            {{ sourceDay.entries.length }} selected</span
          ><button @click="toggleAll">
            {{ allSelected ? 'Clear all' : 'Select all' }}
          </button>
        </div>
        <div v-if="sourceDay" class="copy-items">
          <label
            v-for="item in sourceDay.entries"
            :key="item.id"
            class="copy-item"
          >
            <input v-model="selectedIds" type="checkbox" :value="item.id" />
            <span class="copy-item-info"
              ><b>{{ item.name }}</b
              ><small
                >{{
                  item.quantityLabel || `${item.amount} × ${item.serving}`
                }}
                · {{ item.protein }}g protein · {{ item.carbs }}g carbs</small
              ></span
            >
            <span class="copy-item-kcal"
              >{{ item.calories }}<small>kcal</small></span
            >
          </label>
        </div>
        <button
          class="save-btn copy-submit"
          :disabled="!selectedIds.length"
          @click="copySelected"
        >
          Copy {{ selectedIds.length || '' }}
          {{ selectedIds.length === 1 ? 'item' : 'items' }} to {{ targetLabel }}
        </button>
      </template>
      <div v-else class="copy-empty">
        No earlier days have logged foods to copy yet.
      </div>
    </section>
  </div>
</template>
