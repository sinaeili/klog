<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Food } from '../types/food'

const props = defineProps<{ foods: Food[] }>()
const emit = defineEmits<{
  close: []
  add: [food: Food, amount: number]
  addCustom: [food: Omit<Food, 'id' | 'custom'>, amount: number]
  updateFood: [food: Food]
  removeFood: [id: string]
}>()

const search = ref('')
const selectedFood = ref<Food | null>(null)
const amount = ref(100)
const showCustom = ref(false)
const editingFood = ref<Food | null>(null)
const custom = ref({
  name: '',
  calories: '',
  protein: '',
  carbs: '',
  serving: '1 serving',
})
const visibleFoods = computed(() =>
  props.foods.filter((food) =>
    food.name.toLowerCase().includes(search.value.toLowerCase()),
  ),
)
const isGramFood = computed(() => selectedFood.value?.serving === '100 g')

const selectFood = (food: Food) => {
  selectedFood.value = food
  amount.value = food.serving === '100 g' ? 100 : 1
}

const addSelectedFood = () => {
  if (!selectedFood.value) return
  emit('add', selectedFood.value, amount.value)
  emit('close')
}

const submitCustom = () => {
  if (!custom.value.name.trim()) return
  emit(
    'addCustom',
    {
      name: custom.value.name.trim(),
      calories: Number(custom.value.calories) || 0,
      protein: Number(custom.value.protein) || 0,
      carbs: Number(custom.value.carbs) || 0,
      serving: custom.value.serving.trim() || '1 serving',
    },
    1,
  )
  emit('close')
}

const startEditing = (food: Food) => {
  editingFood.value = food
  custom.value = {
    name: food.name,
    calories: String(food.calories),
    protein: String(food.protein),
    carbs: String(food.carbs),
    serving: food.serving,
  }
  showCustom.value = false
}

const saveFoodEdit = () => {
  if (!editingFood.value || !custom.value.name.trim()) return
  emit('updateFood', {
    ...editingFood.value,
    name: custom.value.name.trim(),
    calories: Number(custom.value.calories) || 0,
    protein: Number(custom.value.protein) || 0,
    carbs: Number(custom.value.carbs) || 0,
    serving: custom.value.serving.trim() || '1 serving',
  })
  editingFood.value = null
  custom.value = {
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    serving: '1 serving',
  }
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <section class="sheet">
      <div class="sheet-grabber"></div>
      <div class="sheet-head">
        <div>
          <div class="eyebrow">YOUR FOOD LIBRARY</div>
          <h2>Add food</h2>
        </div>
        <button
          class="icon-btn close-btn"
          aria-label="Close"
          @click="emit('close')"
        >
          ×
        </button>
      </div>
      <label class="search-box"
        ><span>⌕</span><input v-model="search" placeholder="Search foods..."
      /></label>
      <div class="library-list">
        <div
          v-for="food in visibleFoods"
          :key="food.id"
          class="library-food"
          :class="{ 'selected-food': selectedFood?.id === food.id }"
        >
          <button class="library-food-select" @click="selectFood(food)">
            <span class="lib-info"
              ><b>{{ food.name }}</b
              ><small
                >{{ food.serving }} · {{ food.protein }}g protein ·
                {{ food.carbs }}g carbs</small
              ></span
            ><span class="lib-kcal">{{ food.calories }}<small>kcal</small></span
            ><span class="lib-add">{{
              selectedFood?.id === food.id ? '✓' : '+'
            }}</span>
          </button>
          <button
            class="food-edit-icon"
            :aria-label="`Edit ${food.name}`"
            title="Edit food"
            @click="startEditing(food)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
            </svg>
          </button>
          <button
            v-if="food.custom"
            class="food-delete-icon"
            :aria-label="`Delete ${food.name}`"
            title="Delete custom food"
            @click="emit('removeFood', food.id)"
          >
            ×
          </button>
        </div>
        <div v-if="!visibleFoods.length" class="no-results">
          No foods found. Add it as a custom food.
        </div>
      </div>
      <div v-if="selectedFood" class="selected-food-editor">
        <label class="amount-label"
          >{{
            isGramFood ? 'Amount in grams' : `Amount (${selectedFood.serving})`
          }}
          <div class="amount-control">
            <button
              aria-label="Decrease amount"
              @click="
                amount = Math.max(
                  isGramFood ? 1 : 0.1,
                  Math.round((amount - (isGramFood ? 10 : 0.5)) * 10) / 10,
                )
              "
            >
              −</button
            ><input
              v-model.number="amount"
              aria-label="Food amount"
              type="number"
              :min="isGramFood ? 1 : 0.1"
              :step="isGramFood ? 1 : 0.5"
            /><span>{{ isGramFood ? 'g' : 'servings' }}</span
            ><button
              aria-label="Increase amount"
              @click="
                amount =
                  Math.round((amount + (isGramFood ? 10 : 0.5)) * 10) / 10
              "
            >
              +
            </button>
          </div>
        </label>
        <div class="amount-preview">
          {{
            isGramFood
              ? Math.round((selectedFood.calories * amount) / 100)
              : Math.round(selectedFood.calories * amount)
          }}
          kcal ·
          {{
            isGramFood
              ? Math.round((selectedFood.protein * amount) / 10) / 10
              : Math.round(selectedFood.protein * amount * 10) / 10
          }}g protein ·
          {{
            isGramFood
              ? Math.round((selectedFood.carbs * amount) / 10) / 10
              : Math.round(selectedFood.carbs * amount * 10) / 10
          }}g carbs
        </div>
        <button class="save-btn" @click="addSelectedFood">Add to day</button>
      </div>
      <form
        v-if="editingFood"
        class="custom-form"
        @submit.prevent="saveFoodEdit"
      >
        <strong class="food-edit-title">Edit food</strong>
        <label>Food name<input v-model="custom.name" required /></label>
        <label
          >Serving description<input v-model="custom.serving" required
        /></label>
        <div class="custom-macros">
          <label
            >Calories<input
              v-model="custom.calories"
              type="number"
              min="0"
              required /></label
          ><label
            >Protein (g)<input
              v-model="custom.protein"
              type="number"
              min="0"
              step="0.1"
              required /></label
          ><label
            >Carbs (g)<input
              v-model="custom.carbs"
              type="number"
              min="0"
              step="0.1"
              required
          /></label>
        </div>
        <div class="food-edit-actions">
          <button class="save-btn" type="submit">Save food</button
          ><button
            class="food-edit-cancel"
            type="button"
            @click="editingFood = null"
          >
            Cancel
          </button>
        </div>
      </form>
      <!-- prettier-ignore -->
      <button
        class="custom-toggle"
        @click="
          showCustom = !showCustom;
          editingFood = null
        "
      >
        + Create a custom food <span>{{ showCustom ? '−' : '›' }}</span>
      </button>
      <form
        v-if="showCustom"
        class="custom-form"
        @submit.prevent="submitCustom"
      >
        <label
          >Food name<input
            v-model="custom.name"
            required
            placeholder="e.g. Protein smoothie"
        /></label>
        <label
          >Serving description<input
            v-model="custom.serving"
            placeholder="1 serving"
        /></label>
        <div class="custom-macros">
          <label
            >Calories<input
              v-model="custom.calories"
              type="number"
              min="0"
              required
              placeholder="0" /></label
          ><label
            >Protein (g)<input
              v-model="custom.protein"
              type="number"
              min="0"
              step="0.1"
              required
              placeholder="0" /></label
          ><label
            >Carbs (g)<input
              v-model="custom.carbs"
              type="number"
              min="0"
              step="0.1"
              required
              placeholder="0"
          /></label>
        </div>
        <button class="save-btn" type="submit">Save and add to day</button>
      </form>
    </section>
  </div>
</template>
