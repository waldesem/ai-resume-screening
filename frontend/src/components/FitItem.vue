<script setup lang="ts">
const { icon, label, items, color } = defineProps<{
  icon: string;
  label: string;
  color: string;
  items: Array<string>;
}>();
</script>

<template>
  <div class="flex items-center gap-3 py-3.5">
    <UIcon :name="icon" :color="color" size="24" />
    <div class="font-semibold text-secondary tracking-wide">{{ label }}</div>
  </div>

  <ul class="text-secondary/90 text-sm ps-4 mt-1 leading-relaxed space-y-1.5">
    <li v-for="item in items" :key="item">{{ item }}</li>
    <li v-if="!items.length" class="opacity-60 italic">Нет данных</li>
  </ul>
</template>
