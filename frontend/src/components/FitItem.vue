<script setup lang="ts">
const { icon, label, items } = defineProps<{
  icon: string;
  label: string;
  items: Array<string>;
}>();
</script>

<template>
  <div class="flex items-center gap-2 py-2">
    <UIcon :name="icon" />
    <div class="font-semibold text-secondary">{{ label }}</div>
  </div>
  <ul>
    <li v-for="item in items" :key="item">{{ item }}</li>
    <li v-if="!items.length">—</li>
  </ul>
</template>
