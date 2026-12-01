<script setup lang="ts">
import { computed } from "vue";

import type { Fit } from "../types";
import {
  confidenceLabel,
  formatYears,
  verdictClass,
  verdictLabel,
} from "../utils/format";
import FitItem from "./FitItem.vue";

import ReportNumber from "./ReportNumber.vue";

const props = defineProps<{ fit: Fit }>();

const verdict = computed(() => props.fit.verdict ?? "unknown");
const score = computed(() => {
  const value = props.fit.score;
  if (value === null || value === undefined) {
    return 0;
  }
  return Math.min(100, Math.max(0, value));
});

const strengths = computed(() => props.fit.strengths ?? []);
const gaps = computed(() => props.fit.gaps ?? []);
const matched = computed(() => props.fit.matched_requirements ?? []);
const unmatched = computed(() => props.fit.unmatched_requirements ?? []);
const hasYears = computed(
  () =>
    props.fit.relevant_experience_years != null ||
    props.fit.required_experience_years != null,
);
</script>

<template>
  <div class="grid gap-3 pt-2">
    <ReportNumber num="2" label="Соответствие должности" />

    <div class="grid grid-cols-4 gap-3">
      <UCard variant="soft">
        <div class="font-semibold text-secondary pb-1">РЕШЕНИЕ</div>
        <UBadge
          :color="verdictClass(verdict)"
          :label="verdictLabel(verdict)"
          size="lg"
        />
      </UCard>

      <div class="col-span-2">
        <UCard variant="soft">
          <div class="font-semibold text-secondary">ШКАЛА СООТВЕТСТВИЯ</div>
          <UProgress
            :model-value="score"
            :color="verdictClass(verdict)"
            status
          />
        </UCard>
      </div>

      <UCard variant="soft" class="text-secondary">
        <div class="font-semibold pb-1">УВЕРЕННОСТЬ</div>
        <div class="font-bold">
          {{ confidenceLabel(fit.confidence) }}
        </div>
      </UCard>
    </div>

    <UAlert v-if="fit.summary" color="info" :title="fit.summary" />

    <div v-if="hasYears" class="grid grid-cols-2 gap-3">
      <UCard variant="subtle" class="text-secondary">
        <div class="font-semibold">Релевантный опыт</div>
        <div class="font-bold">
          {{ formatYears(fit.relevant_experience_years) }}
        </div>
      </UCard>
      <UCard variant="subtle" class="text-secondary">
        <div class="font-semibold">Требуется</div>
        <div class="font-bold">
          {{ formatYears(fit.required_experience_years) }}
        </div>
      </UCard>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <UCard>
        <FitItem
          icon="i-lucide-rocket"
          label="Сильные стороны"
          :items="strengths"
        />
        <FitItem
          icon="i-lucide-thumbs-up"
          label="Совпавшие требования"
          :items="matched"
        />
      </UCard>

      <UCard>
        <FitItem
          icon="i-lucide-triangle-alert"
          label="Пробелы / риски"
          :items="gaps"
        />
        <FitItem
          icon="i-lucide-ban"
          label="Несовпавшие требования"
          :items="unmatched"
        />
      </UCard>
    </div>
  </div>
</template>
