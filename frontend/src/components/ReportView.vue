<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import type { ScreeningReport } from "@/types";

const AnalyzeData = defineAsyncComponent(() => import("./AnalyzeData.vue"));

const props = defineProps<{ report: ScreeningReport }>();

const emit = defineEmits(["error"]);

const report = computed(() => props.report);

const color = computed(() => {
  if (report.value.risks.items.high.length) {
    return "error";
  } else if (report.value.risks.items.medium.length) {
    return "info";
  } else {
    return "success";
  }
});

function saveJson(): void {
  try {
    const blob = new Blob([JSON.stringify(report.value, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `report_${new Date().toISOString()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  } catch (error) {
    emit("error", (error as Error).name, (error as Error).message);
  }
}
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex justify-between">
        <div>
          <div class="text-primary font-semibold mb-1">ОТЧЕТ О ПРОВЕРКЕ</div>
          <div class="text-xl font-semibold my-1">
            {{ report.candidate.fullname }}
          </div>
          <div class="text-secondary text-sm mt-1">
            {{ report.candidate.position }}
            <span v-if="report.candidate?.department">
              · {{ report.candidate?.department }}
            </span>
          </div>
        </div>

        <div class="grid items-end text-sm text-secondary">
          <div>Модель: {{ report.model }}</div>
          <div>
            Сформирован:
            {{ new Date(report.generated_at).toUTCString() }}
          </div>
        </div>
      </div>
    </template>

    <div class="grid gap-5">
      <AnalyzeData :data="report.checks" header="Внутренние противоречия" />

      <USeparator />

      <AnalyzeData :data="report.risks" header="Риск-анализ" />
    </div>

    <template #footer>
      <div class="grid gap-5">
        <UAlert :title="report.risks.summary" :color="color" />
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
    </template>
  </UCard>
</template>
