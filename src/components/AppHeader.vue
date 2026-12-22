<script setup lang="ts">
import { ref } from 'vue'

const menuOpen = ref(false)
</script>

<template>
  <header
    class="flex h-[76px] items-center justify-between border-b border-white/[.05] px-7 max-[430px]:px-[18px]"
  >
    <div class="flex items-center gap-[11px]">
      <div
        class="grid size-[35px] rotate-[-30deg] place-items-center rounded-xl bg-[#ffb86b] text-2xl font-bold text-[#171914]"
      >
        ◒
      </div>
      <div>
        <span
          class="block font-display text-[19px] font-extrabold leading-5 tracking-[-.7px]"
          >kLog</span
        ><span class="text-[8px] font-bold tracking-[1.5px] text-[#85878f]"
          >NUTRITION LOG</span
        >
      </div>
    </div>

    <!-- hiding for now -->
    <div class="header-menu" v-if="false">
      <button
        class="icon-btn header-menu-trigger"
        aria-label="Open menu"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="12" cy="12" r="1.5" />
          <circle cx="19" cy="12" r="1.5" />
        </svg>
      </button>
      <div v-if="menuOpen" class="header-menu-panel" role="menu">
        <button type="button" role="menuitem">Option 1</button>
        <button type="button" role="menuitem">Option 2</button>
      </div>
    </div>
  </header>
</template>
