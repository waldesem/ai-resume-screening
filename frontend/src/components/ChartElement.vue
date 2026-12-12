<script setup lang="ts">
import { PropType } from "vue";

interface Item {
  label: string;
  value: number;
  color: string;
}

const { items } = defineProps({
  items: {
    type: Array as PropType<Item[]>,
    required: true,
  },
});
</script>

<template>
  <div
    class="flex justify-center my-2 rounded-lg overflow-hidden bg-white ring ring-secondary/50"
  >
    <div class="gap-3 flex flex-col w-96 p-4 sm:px-6">
      <div class="flex justify-between text-secondary text-sm items-center">
        <span>0%</span>
        <span>100%</span>
      </div>
      <div
        v-for="(item, idx) in items"
        :key="idx"
        class="flex overflow-hidden rounded-full bg-secondary/20 w-full flex-row h-3"
      >
        <div role="progressbar" :style="{ width: item.value + '%' }">
          <div class="size-full" :class="item.color"></div>
        </div>
      </div>
      <div class="flex justify-between gap-1 text-sm">
        <div
          v-for="(item, idx) in items"
          :key="idx"
          class="flex items-center gap-1.5 min-w-0"
        >
          <span class="shrink-0 rounded-full size-2" :class="item.color"></span>
          <span class="truncate text-secondary">{{ item.label }}</span>
          <span class="ms-auto shrink-0 text-secondary/90">
            {{ item.value + "%" }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
