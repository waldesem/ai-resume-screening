<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import { confidenceLabel, verdictClass, verdictLabel } from "@/utils";
import type { Fit } from "@/types";

const FitItem = defineAsyncComponent(() => import("./FitItem.vue"));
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
</script>

<template>
  <div class="grid gap-3 pt-2">
    <ReportNumber num="2" label="Соответствие должности" />

    <div class="grid grid-cols-3 gap-3">
      <UCard variant="soft">
        <div class="font-semibold text-secondary pb-1">РЕШЕНИЕ</div>
        <UBadge
          :color="verdictClass(fit.verdict ?? 'unknown')"
          :label="verdictLabel(fit.verdict ?? 'unknown')"
          size="lg"
        />
      </UCard>

      <UCard variant="soft">
        <div class="font-semibold text-secondary">ШКАЛА СООТВЕТСТВИЯ</div>
        <UProgress
          :model-value="score"
          :color="verdictClass(fit.verdict ?? 'unknown')"
          status
        />
      </UCard>

      <UCard variant="soft" class="text-secondary">
        <div class="font-semibold pb-1">УВЕРЕННОСТЬ</div>
        <div class="font-bold">
          {{ confidenceLabel(fit.confidence) }}
        </div>
      </UCard>
    </div>

    <UAlert v-if="fit.summary" color="info" :title="fit.summary" />

    <div
      class="grid grid-cols-2 gap-3"
      v-if="
        fit.relevant_experience_years != null ||
        fit.required_experience_years != null
      "
    >
      <UCard variant="subtle" class="text-secondary">
        <div class="font-semibold">Релевантный опыт</div>
        <div class="font-bold">
          {{ fit.relevant_experience_years }}
        </div>
      </UCard>
      <UCard variant="subtle" class="text-secondary">
        <div class="font-semibold">Требуется</div>
        <div class="font-bold">
          {{ fit.required_experience_years }}
        </div>
      </UCard>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <UCard>
        <FitItem
          icon="i-lucide-rocket"
          label="Сильные стороны"
          color="success"
          :items="fit.strengths ?? []"
        />
        <FitItem
          icon="i-lucide-thumbs-up"
          label="Совпавшие требования"
          color="info"
          :items="fit.matched_requirements ?? []"
        />
      </UCard>

      <UCard>
        <FitItem
          icon="i-lucide-triangle-alert"
          label="Пробелы / риски"
          color="error"
          :items="fit.gaps ?? []"
        />
        <FitItem
          icon="i-lucide-ban"
          label="Несовпавшие требования"
          color="warning"
          :items="fit.unmatched_requirements ?? []"
        />
      </UCard>
    </div>
  </div>
</template>
