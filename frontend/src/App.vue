<script setup lang="ts">
import { defineAsyncComponent, ref, watch } from "vue";

import { screenPerson } from "./api.ts";
import type { StepperItem } from "@nuxt/ui";
import type { ScreeningReport } from "./types";

const ReportView = defineAsyncComponent(
  () => import("./components/ReportView.vue"),
);
const ScreenForm = defineAsyncComponent(
  () => import("./components/ScreenForm.vue"),
);

const activity = ref<"analyze" | "report" | "upload" | "init">("init");
const candidate = ref("");
const report = ref<ScreeningReport | null>(null);

watch(activity, (newValue) => {
  if (newValue === "init") {
    candidate.value = "";
    report.value = null;
  }
});

const items: StepperItem[] = [
  {
    title: "Загрузка файла",
    description: "Загрузите файл с расширением .json.",
    icon: "i-lucide-download",
    value: "upload",
  },
  {
    title: "Анализ анкеты...",
    description: "Обработка данных на сервере...",
    icon: "i-lucide-brain-circuit",
    value: "analyze",
  },
  {
    title: "Отчет о проверке",
    description: "Результат проверки в виде отчета.",
    icon: "i-lucide-chart-gantt",
    value: "report",
  },
];

async function onSubmit(candidate: unknown) {
  activity.value = "analyze";
  try {
    const response = await screenPerson(candidate);
    if (response.ok) {
      activity.value = "report";
      report.value = (await response.json()) as ScreeningReport;
      toast.add({
        title: "Успех",
        description: "Анкета обработана",
        color: "success",
      });
    } else {
      activity.value = "init";
      toast.add({
        title: "Ошибка",
        description: "Сервер вернул неожиданный статус.",
        color: "error",
      });
    }
  } catch (err) {
    activity.value = "init";
    toast.add({
      title: "Ошибка",
      description: err instanceof Error ? err.message : String(err),
      color: "error",
    });
  }
}
</script>

<template>
  <UApp>
    <UContainer>
      <header class="flex items-center gap-2 my-5 no-print">
        <UIcon name="i-lucide-cpu-ai" class="text-primary" size="32" />
        <div class="text-xl font-bold text-error ms-2">Resume Screening</div>
      </header>
      <UMain>
        <div class="grid gap-y-3">
          <ScreenForm
            :candidate="candidate"
            :activity="activity"
            @update="
              candidate = $event;
              activity = 'upload';
            "
            @reset="activity = 'init'"
            @submit="onSubmit"
          />

          <UCard class="w-full no-print">
            <UStepper v-model="activity" :items="items" disabled />
          </UCard>

          <ReportView v-if="report" :report="report" />
        </div>
      </UMain>

      <UFooter class="text-secondary text-sm my-4 no-print">
        <template #left>AI Resume Screening</template>
        <template #right>Quart · Ollama · Qwen · Vue</template>
      </UFooter>
    </UContainer>
  </UApp>
</template>
