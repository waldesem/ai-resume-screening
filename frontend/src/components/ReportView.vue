<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import { useDateFormat } from "@vueuse/core";
import { downloadJson, verdictClass } from "@/utils";
import type { CandidateFacts, ScreeningReport, CardFields } from "@/types";

const ContradictPanel = defineAsyncComponent(() => import("./ContraPanel.vue"));
const FitPanel = defineAsyncComponent(() => import("./FitPanel.vue"));
const ResultPanel = defineAsyncComponent(() => import("./ResultPanel.vue"));

const { report } = defineProps<{ report: ScreeningReport }>();

const candidate = computed(() => report.candidate ?? {});
const contradictions = computed(() => report.contradictions ?? {});
const fit = computed(() => report.fit ?? {});
const errors = computed(() => report.analysis_errors ?? []);
const generatedAt = useDateFormat(report.generated_at, "YYYY-MM-DD (ddd)");

function saveJson(): void {
  const stamp = useDateFormat(new Date(), "YYYY-MM-DD (ddd)");
  downloadJson(report, `report_${stamp.value}.json`);
}

const dataCard: CardFields<CandidateFacts>[] = [
  {
    title: "Возраст",
    description: (row) => String(row.age ?? "—"),
  },
  {
    title: "Стаж по датам",
    description: (row) => row.career_span_years?.toString() ?? "0",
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
              · {{ candidate.department }}
            </span>
          </div>
        </div>

        <div v-if="report" class="text-sm text-secondary">
          <div>Модель: {{ report.model }}</div>
          <div>Сформирован: {{ generatedAt }}</div>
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
