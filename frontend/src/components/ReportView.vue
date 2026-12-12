<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import type { ScreeningReport } from "@/types";

const AlertElement = defineAsyncComponent(() => import("./AlertElement.vue"));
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
    return "secondary";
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
  <div
    id="report"
    class="rounded-lg overflow-hidden bg-white ring ring-secondary/50 divide-y divide-secondary/50"
  >
    <div class="p-4 sm:px-6">
      <div class="flex justify-between">
        <div>
          <div class="text-info font-semibold mb-1">ОТЧЕТ О ПРОВЕРКЕ</div>
          <div class="text-xl font-semibold text-secondary my-1">
            {{ report.candidate.fullname }}
          </div>
          <div class="text-secondary/90 text-sm mt-1">
            {{ report.candidate.position }}
            <span v-if="report.candidate?.department">
              · {{ report.candidate?.department }}
            </span>
          </div>
        </div>

        <div class="grid items-end text-sm text-secondary/90">
          <div>Модель: {{ report.model }}</div>
          <div>
            Сформирован:
            {{ new Date(report.generated_at).toUTCString() }}
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-5 p-4 sm:p-6">
      <AnalyzeData :data="report.checks" header="Внутренние противоречия" />

      <AnalyzeData :data="report.risks" header="Риск-анализ" />
    </div>
    <div class="grid gap-5 p-4 sm:px-6">
      <AlertElement :title="report.risks.summary" :color="color" />
      <button
        type="button"
        class="rounded-md font-medium inline-flex items-center transition-colors px-2.5 py-1.5 text-sm w-full justify-center ring ring-inset ring-secondary/50 text-secondary hover:bg-secondary/50 no-print"
        @click="saveJson"
      >
        <span class="truncate">Скачать отчёт в JSON</span>
      </button>
    </div>
  </div>
</template>
