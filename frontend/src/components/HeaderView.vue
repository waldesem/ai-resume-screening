<script setup lang="ts">
import { Bot, BotOff, CpuAi } from "@lucide/vue";

const { data } = defineProps<{
  data: string | null;
}>();
</script>

<template>
  <header class="flex justify-between my-5 no-print">
    <div class="flex items-center gap-2">
      <CpuAi size="32" class="text-info" />
      <div class="text-2xl font-bold text-error">Resume Screening</div>
    </div>

    <div class="flex items-center gap-2 pe-3">
      <div
        class="relative bg-white text-xs p-2 rounded-lg mr-3 before:content-[''] before:absolute before:top-3 before:-right-2 before:border-y-6 before:border-y-transparent before:border-l-6 ring ring-inset"
        :class="
          data
            ? 'text-info before:border-l-info ring-info'
            : 'text-error before:border-l-error ring-error'
        "
      >
        {{ data ? "На связи!" : "Отключен" }}
      </div>
      <Bot v-if="data" class="text-info" />
      <BotOff v-else class="text-error" />
    </div>
  </header>
</template>
