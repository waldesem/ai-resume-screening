<script setup lang="ts">
import { computed } from "vue";
import { useDateFormat } from "@vueuse/core";

import { downloadJson } from "../utils/download";
import { formatYears, verdictClass } from "../utils/format";

import ContradictPanel from "./ContradictPanel.vue";
import FitPanel from "./FitPanel.vue";

import type { CandidateFacts, ScreeningReport, CardFields } from "../types";
import ResultPanel from "./ResultPanel.vue";

const props = defineProps<{ report: ScreeningReport }>();

const candidate = computed(() => props.report.candidate ?? {});
const contradictions = computed(() => props.report.contradictions ?? {});
const fit = computed(() => props.report.fit ?? {});
const errors = computed(() => props.report.analysis_errors ?? []);
const generatedAt = useDateFormat(
  computed(() => props.report.generated_at),
  "YYYY-MM-DD (ddd)",
  { locales: "ru-RU" },
);

function saveJson(): void {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  downloadJson(props.report, `candidate_report_${stamp}.json`);
}

const dataCard: CardFields<CandidateFacts>[] = [
  {
    title: "Возраст",
    description: (row) => String(row.age ?? "—"),
  },
  {
    title: "Стаж по датам",
    description: (row) => formatYears(row.career_span_years),
  },
  {
    title: "Образование",
    description: (row) => String(row.education_count ?? 0),
  },
  {
    title: "Мест работы",
    description: (row) => String(row.experience_count ?? 0),
  },
];
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex justify-between">
        <div>
          <div class="text-primary font-semibold mb-1">ОТЧЕТ О ПРОВЕРКЕ</div>
          <div class="text-xl font-semibold my-1">
            {{ candidate.full_name || "Кандидат без имени" }}
          </div>
          <div class="text-secondary text-sm mt-1">
            {{ candidate.position_name || "Должность не указана" }}
            <span v-if="candidate.department">
              · {{ candidate.department }}</span
            >
          </div>
        </div>

        <div class="text-sm text-secondary">
          <div v-if="report.model">Модель: {{ report.model }}</div>
          <div v-if="generatedAt">Сформирован: {{ generatedAt }}</div>
        </div>
      </div>
    </template>

    <div class="grid gap-3">
      <div class="grid grid-cols-4 gap-3">
        <UCard
          v-for="(data, idx) in dataCard"
          :key="`${idx}-${data.title}`"
          variant="subtle"
          :title="data.title"
          :description="data.description(candidate)"
        />
      </div>

      <ContradictPanel :contradictions="contradictions" />

      <FitPanel :fit="fit" />

      <ResultPanel
        :color="verdictClass(fit.verdict)"
        :title="report.recommendation || '—'"
        :errors="errors"
      />

      <UButton
        v-if="report"
        class="no-print"
        color="secondary"
        icon="i-lucide-download"
        label="Скачать отчёт в JSON"
        block
        @click="saveJson"
      />
    </div>
  </UCard>
</template>
