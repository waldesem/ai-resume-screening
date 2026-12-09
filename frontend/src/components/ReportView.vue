<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import { downloadBlob } from "@/utils";
import type { ScreeningReport } from "@/types";

const AnalyzeData = defineAsyncComponent(() => import("./AnalyzeData.vue"));

const props = defineProps<{ report: ScreeningReport }>();

const report = computed(() => props.report);

function saveJson(): void {
  downloadBlob(
    JSON.stringify(report.value, null, 2),
    `report_${new Date().toISOString()}.json`,
    "application/json;charset=utf-8",
  );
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
          <div>Сформирован: {{ report.generated_at }}</div>
        </div>
      </div>
    </template>

    <div class="grid gap-3">
      <AnalyzeData :data="report.checks" header="Внутренние противоречия" />

      <AnalyzeData :data="report.risks" header="Риск-анализ" />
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
