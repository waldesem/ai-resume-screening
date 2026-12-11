<script setup lang="ts">
import { computed } from "vue";

const { title, description, color, attr } = defineProps<{
  title: string;
  description?: string;
  color: string;
  attr?: string;
}>();

const variants: Record<string, string> = {
  red: "bg-error/20 text-error ring-error/40",
  green: "bg-success/20 text-success ring-success/40",
  sky: "bg-info/20 text-info ring-info/40",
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
