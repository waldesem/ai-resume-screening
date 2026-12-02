<script setup lang="ts">
defineProps(["num", "label"]);
</script>

<template>
  <div class="inline-block font-semibold text-lg pt-2">
    <span class="bg-elevated px-2 rounded-lg">{{ num }}</span>
    {{ label }}
  </div>
</template>
