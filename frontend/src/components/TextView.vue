<script setup lang="ts">
const { data } = defineProps<{ data: string | null }>();
</script>

<template>
  <div class="relative inline-flex items-center">
    <textarea
      rows="36"
      class="w-full rounded-md border-0 placeholder:text-secondary/50 opacity-75 px-2.5 py-1.5 gap-1.5 bg-secondary/5 ring ring-inset ring-secondary/50 resize-none md:text-sm"
      disabled
      :value="
        data
          ? JSON.stringify(data, null, 2)
          : `{'position': 'Software Engineer', 'department': 'Департамент разработки', 'experience': [...], ...}`
      "
      style=""
    />
  </div>
</template>
