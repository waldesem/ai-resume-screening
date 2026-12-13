<script setup lang="ts">
import { computed } from "vue";
import type { Alert, Colors } from "@/types";

const { title, description, color } = defineProps<Alert>();

const variants: Record<Colors, string> = {
  error: "bg-error/20 text-error ring-error/40",
  success: "bg-success/20 text-success ring-success/40",
  info: "bg-info/20 text-info ring-info/40",
  warning: "bg-warning/20 text-warning ring-warning/40",
  secondary: "bg-secondary/20 text-secondary ring-secondary/40",
};

const classes = computed(() => variants[color] ?? variants.info);
</script>

<template>
  <div
    class="relative overflow-hidden w-full rounded-lg p-4 flex gap-2.5 items-start ring ring-inset"
    :class="classes"
  >
    <div class="flex-1 flex flex-col">
      <div v-if="title" class="text-sm font-medium">{{ title }}</div>
      <div v-if="description" class="text-sm mt-1">
        {{ description }}
      </div>
    </div>
  </div>
</template>
