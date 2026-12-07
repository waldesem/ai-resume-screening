<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import { riskClass, riskLabel } from "@/utils";
import type { Fit } from "@/types";

const ReportNumber = defineAsyncComponent(() => import("./ReportNum.vue"));

const props = defineProps<{ fit: Fit }>();

const fit = computed(() => props.fit);

const score = computed(() => {
  const value = fit.value.score;
  if (value === null || value === undefined) {
    return 0;
  }
  return Math.min(100, Math.max(0, value));
});

const CONFIDENCE_LABELS: Record<string, string[]> = {
  high: ["высокая", "success"],
  medium: ["средняя", "info"],
  low: ["низкая", "error"],
};

const confidence = computed(() =>
  fit.value.confidence
    ? CONFIDENCE_LABELS[fit.value.confidence]
    : CONFIDENCE_LABELS.medium,
);
</script>

<template>
  <div class="grid gap-3 pt-2">
    <ReportNumber num="2" label="Соответствие должности" />

    <div class="grid grid-cols-4 gap-3 text-center">
      <UCard variant="soft">
        <div class="font-semibold text-secondary pb-3">РЕШЕНИЕ</div>
        <UBadge
          :color="riskClass(fit.risk ?? 'secondary')"
          :label="riskLabel(fit.risk ?? 'unknown')"
          size="lg"
        />
      </UCard>

      <UCard variant="soft" class="col-span-2">
        <div class="font-semibold text-secondary">ШКАЛА СООТВЕТСТВИЯ</div>
        <UProgress
          :model-value="score"
          :color="riskClass(fit.risk ?? 'unknown')"
          status
        />
      </UCard>

      <UCard variant="soft" class="text-secondary">
        <div class="font-semibold pb-3">УВЕРЕННОСТЬ</div>
        <UBadge :color="confidence[1]" :label="confidence[0]" size="lg" />
      </UCard>
    </div>

    <UAlert
      v-if="fit.summary"
      :color="riskClass(fit.risk ?? 'secondary')"
      :title="fit.summary"
    >
      <ul class="text-secondary/90 text-sm ps-7">
        <li v-for="item in fit.descriptions" :key="item" class="list-disc my-1">
          {{ item }}
        </li>
      </ul>
    </UAlert>
  </div>
</template>
