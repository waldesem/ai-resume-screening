<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref } from "vue";
import { getHealth, screenPerson } from "./api.ts";
import type { ScreeningReport } from "./types";

const AlertElement = defineAsyncComponent(
  () => import("./components/AlertElement.vue"),
);
const ReportView = defineAsyncComponent(
  () => import("./components/ReportView.vue"),
);
const ScreenView = defineAsyncComponent(
  () => import("./components/ScreenForm.vue"),
);

const welcome = {
  title: "Добро пожаловать в AI Resume Screening",
  description: "Для начала работы загрузите данные анкеты",
  color: "green",
};

const alert = ref(welcome);

const report = ref<ScreeningReport | null>(null);

const data = ref<object | null | string>(
  "{'position': 'Software Engineer', 'department': 'Департамент разработки', 'experience': [...], ...}",
);

onMounted(async () => {
  try {
    const response = await getHealth();
    if (response.ok) {
      data.value = await response.json();
    } else {
      onAlert("Ошибка", "Не удалось получить данные");
    }
  } catch (err) {
    if (err instanceof Error) onAlert(err.name, err.message);
    else onAlert("Ошибка", String(err));
  }
});

async function onSubmit(candidate: object) {
  data.value = candidate;
  try {
    onAlert("Анализ анкеты", "Идет анализ анкеты...", "sky");
    const response = await screenPerson(candidate);
    if (response.ok) {
      report.value = (await response.json()) as ScreeningReport;
      onAlert("Анализ анкеты", "Анализ анкеты завершен", "green");
    } else {
      const { error, details } = (await response.json()) as {
        error: string;
        details: string;
      };
      onAlert(error, details);
    }
  } catch (err) {
    if (err instanceof Error) onAlert(err.name, err.message);
    else onAlert("Ошибка", String(err));
  }
}

function onAlert(title: string, description: string, color: string = "red") {
  alert.value = {
    title: title,
    description: description,
    color: color,
  };
}

function onReset() {
  report.value = {} as ScreeningReport;
  alert.value = welcome;
}
</script>

<template>
  <div class="w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8">
    <header class="flex items-center gap-2 my-5 no-print">
      <div class="text-2xl font-bold text-red-500">AI Resume Screening</div>
    </header>
    <main class="min-h-[calc(100vh-var(--ui-header-height))]">
      <div class="grid gap-y-3">
        <ScreenView @error="onAlert" @reset="onReset" @submit="onSubmit" />

        <AlertElement
          :title="alert.title"
          :description="alert.description"
          :color="alert.color"
          attr="no-print"
        />

        <ReportView v-if="report" :report="report" @error="onAlert" />

        <div v-else class="relative inline-flex items-center no-print">
          <textarea
            rows="36"
            class="w-full rounded-md border-0 placeholder:text-dimmed cursor-not-allowed opacity-75 px-2.5 py-1.5 text-base/5 gap-1.5 text-highlighted bg-gray-100 ring ring-inset ring-gray-500 resize-none md:text-sm"
            disabled
            :value="
              data
                ? JSON.stringify(data, null, 2)
                : `{'position': 'Software Engineer', 'department': 'Департамент разработки', 'experience': [...], ...}`
            "
            style=""
          ></textarea>
        </div>
      </div>
    </main>

    <footer
      class="flex justify-between text-gray-500 text-sm my-8 px-2 no-print"
    >
      <span>AI Resume Screening</span>
      <span>Ollama · Qwen · Quart · Vue</span>
    </footer>
  </div>
</template>
