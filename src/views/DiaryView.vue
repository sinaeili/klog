<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '../components/AppHeader.vue'
import CopyFoodModal from '../components/CopyFoodModal.vue'
import EditFoodModal from '../components/EditFoodModal.vue'
import FoodDiaryList from '../components/FoodDiaryList.vue'
import FoodPickerModal from '../components/FoodPickerModal.vue'
import MacroSummary from '../components/MacroSummary.vue'
import { useFoodDiary } from '../composables/useFoodDiary'
import type { Food, FoodEntry } from '../types/food'

const {
  formattedDate,
  foods,
  entries,
  previousDays,
  totals,
  manual,
  updateManual,
  goals,
  shiftDay,
  addFood: logFood,
  addCustomFood: logCustomFood,
  updateFood,
  removeFood,
  removeEntry,
  updateEntry,
  copyEntriesFrom,
} = useFoodDiary()
const showFoodPicker = ref(false)
const showCopyModal = ref(false)
const editingEntry = ref<FoodEntry | null>(null)

const addFood = (food: Food, amount: number) => {
  logFood(food, amount)
  showFoodPicker.value = false
}

const addCustomFood = (food: Omit<Food, 'id' | 'custom'>, amount: number) => {
  logCustomFood(food, amount)
  showFoodPicker.value = false
}

const copyFoodEntries = (sourceDate: string, ids: string[]) => {
  copyEntriesFrom(sourceDate, ids)
  showCopyModal.value = false
}

const editFood = (id: string) => {
  editingEntry.value = entries.value.find((entry) => entry.id === id) || null
}

const saveFoodEdit = (
  id: string,
  changes: Pick<
    FoodEntry,
    'name' | 'amount' | 'quantityLabel' | 'calories' | 'protein' | 'carbs'
  >,
) => {
  updateEntry(id, changes)
  editingEntry.value = null
}
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main>
      <div class="day-nav">
        <button
          class="icon-btn"
          aria-label="Previous day"
          @click="shiftDay(-1)"
        >
          ‹
        </button>
        <div>
          <div class="eyebrow">YOUR INTAKE</div>
          <h1>{{ formattedDate }}</h1>
        </div>
        <button class="icon-btn" aria-label="Next day" @click="shiftDay(1)">
          ›
        </button>
      </div>
      <MacroSummary
        :totals="totals"
        :goals="goals"
        :manual="manual"
        @update:manual="updateManual"
      />
      <section class="food-section">
        <div class="section-head">
          <div>
            <div class="eyebrow">FOOD DIARY</div>
            <h2>Today’s food</h2>
          </div>
          <div class="food-actions">
            <button class="copy-btn" @click="showCopyModal = true">
              Copy from day</button
            ><button class="add-btn" @click="showFoodPicker = true">
              <span>+</span> Add food
            </button>
          </div>
        </div>
        <FoodDiaryList
          :entries="entries"
          @remove="removeEntry"
          @edit="editFood"
          @add="showFoodPicker = true"
        />
      </section>
    </main>
    <FoodPickerModal
      v-if="showFoodPicker"
      :foods="foods"
      @close="showFoodPicker = false"
      @add="addFood"
      @add-custom="addCustomFood"
      @update-food="updateFood"
      @remove-food="removeFood"
    />
    <CopyFoodModal
      v-if="showCopyModal"
      :days="previousDays"
      :target-label="formattedDate"
      @close="showCopyModal = false"
      @copy="copyFoodEntries"
    />
    <EditFoodModal
      v-if="editingEntry"
      :entry="editingEntry"
      @close="editingEntry = null"
      @save="saveFoodEdit"
    />
  </div>
</template>
