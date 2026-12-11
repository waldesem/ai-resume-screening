<script setup lang="ts">
import { computed } from "vue";

const { title, description, color, attr } = defineProps<{
  title: string;
  description?: string;
  color: string;
  attr?: string;
}>();

const variants: Record<string, string> = {
  red: "bg-red-200 text-red-600 ring-red-300",
  green: "bg-green-200 text-green-600 ring-green-300",
  sky: "bg-sky-200 text-sky-600 ring-sky-300",
};

const classes = computed(() => variants[color] ?? variants.sky);
</script>

<template>
  <div
    class="relative overflow-hidden w-full rounded-lg p-4 flex gap-2.5 items-start ring ring-inset"
    :class="[classes, attr]"
  >
    <div class="flex-1 flex flex-col">
      <div v-if="title" class="text-sm font-medium">{{ title }}</div>
      <div v-if="description" class="text-sm mt-1">
        {{ description }}
      </div>
    </div>
  </div>
</template>
