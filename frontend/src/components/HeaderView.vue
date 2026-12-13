<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";
import { Bot, BotOff, CpuAi } from "@lucide/vue";

const { health } = defineProps<{
  health: boolean;
}>();

const botBtn = useTemplateRef("botBtn");

onMounted(() => {
  botBtn.value?.showPopover();
});
</script>

<template>
  <header class="flex justify-between my-5 no-print">
    <div class="flex items-center gap-2">
      <CpuAi size="32" class="text-info" />
      <div class="text-2xl font-bold text-error">Resume Screening</div>
    </div>

    <div
      id="bot-popover"
      ref="botBtn"
      popover="auto"
      style="
        position-anchor: --bot-btn;
        position-area: left center;
        margin-right: 8px;
      "
      class="m-0 w-max bg-white text-xs p-2 rounded-lg ring ring-inset shadow-lg"
      :class="health ? 'text-info ring-info/50' : 'text-error ring-error/50'"
    >
      {{ health ? "На связи!" : "Отключен" }}
    </div>
    <button
      type="button"
      popovertarget="bot-popover"
      style="anchor-name: --bot-btn"
    >
      <Bot v-if="health" class="text-info" />
      <BotOff v-else class="text-error" />
    </button>
  </header>
</template>
