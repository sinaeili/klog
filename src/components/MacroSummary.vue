<script setup lang="ts">
import type { MacroTotals } from '../types/food'

defineProps<{ totals: MacroTotals; goals: MacroTotals }>()
const progress = function (value: number, goal: number) {
  return Math.min((value / goal) * 100, 100)
}
</script>

<template>
  <section class="summary" aria-label="Daily nutrition totals">
    <div class="calorie-row">
      <div>
        <div class="metric-label">CALORIES</div>
        <div class="calorie-value">
          {{ Math.round(totals.calories).toLocaleString()
          }}<span> / {{ goals.calories.toLocaleString() }}</span>
        </div>
      </div>
      <div
        class="calorie-ring"
        :style="{ '--p': `${progress(totals.calories, goals.calories)}%` }"
      >
        <span
          >{{ Math.round(progress(totals.calories, goals.calories))
          }}<small>%</small></span
        >
      </div>
    </div>
    <div class="track">
      <i
        :style="{ width: `${progress(totals.calories, goals.calories)}%` }"
      ></i>
    </div>
    <div class="macro-grid">
      <div class="macro">
        <div class="macro-head">
          <span>PROTEIN</span
          ><b
            >{{ totals.protein.toFixed(1)
            }}<small> / {{ goals.protein }} g</small></b
          >
        </div>
        <div class="track protein">
          <i
            :style="{ width: `${progress(totals.protein, goals.protein)}%` }"
          ></i>
        </div>
      </div>
      <div class="macro">
        <div class="macro-head">
          <span>CARBS</span
          ><b
            >{{ totals.carbs.toFixed(1)
            }}<small> / {{ goals.carbs }} g</small></b
          >
        </div>
        <div class="track carbs">
          <i :style="{ width: `${progress(totals.carbs, goals.carbs)}%` }"></i>
        </div>
      </div>
    </div>
  </section>
</template>
