<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import { useDateFormat } from "@vueuse/core";
import { downloadJson, riskClass } from "@/utils";
import type { ScreeningReport } from "@/types";

const ContradictPanel = defineAsyncComponent(() => import("./ContraPanel.vue"));
const RiskPanel = defineAsyncComponent(() => import("./RiskPanel.vue"));

const props = defineProps<{ report: ScreeningReport }>();

const report = computed(() => props.report);

const generatedAt = useDateFormat(
  report.value.generated_at,
  "YYYY-MM-DD (ddd)",
);

function saveJson(): void {
  downloadJson(report.value, `report_${new Date().toISOString()}.json`);
}
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex justify-between">
        <div>
          <div class="text-primary font-semibold mb-1">ОТЧЕТ О ПРОВЕРКЕ</div>
          <div class="text-xl font-semibold my-1">
            {{ report.candidate.fullname || "Кандидат без имени" }}
          </div>
          <div class="text-secondary text-sm mt-1">
            {{ report.candidate.position || "Должность не указана" }}
            <span v-if="report.candidate?.department">
              · {{ report.candidate?.department }}
            </span>
          </div>
        </div>

        <div class="text-sm text-secondary">
          <div>Модель: {{ report.model }}</div>
          <div>Сформирован: {{ generatedAt }}</div>
        </div>
      </div>
    </template>

    <div class="grid gap-3">
      <ContradictPanel :contradictions="report.contradictions ?? {}" />

      <RiskPanel :risk="report.risks ?? {}" />
    </div>
    <template #footer>
      <UButton
        v-if="report"
        class="no-print"
        color="secondary"
        icon="i-lucide-download"
        label="Скачать отчёт в JSON"
        block
        @click="saveJson"
      />
    </template>
  </UCard>
</template>
