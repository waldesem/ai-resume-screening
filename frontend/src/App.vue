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
  color: "success",
};

const alert = ref(welcome);

const report = ref<ScreeningReport | null>(null);

const data = ref<object | null | string>("");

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
    onAlert("Анализ анкеты", "Идет анализ анкеты...", "info");
    const response = await screenPerson(candidate);
    if (response.ok) {
      report.value = (await response.json()) as ScreeningReport;
      onAlert("Анализ анкеты", "Анализ анкеты завершен", "success");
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
    <header class="flex justify-between my-5 no-print">
      <div class="flex items-center gap-2 text-info">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-cpu-ai preview-icon shrink-0"
        >
          <path d="M12 20v2" />
          <path d="M12 2v2" />
          <path d="M16 9v6" />
          <path d="M17 20v2" />
          <path d="M17 2v2" />
          <path d="M2 12h2" />
          <path d="M2 17h2" />
          <path d="M2 7h2" />
          <path d="M20 12h2" />
          <path d="M20 17h2" />
          <path d="M20 7h2" />
          <path d="M7 20v2" />
          <path d="M7 2v2" />
          <path d="M8 13h4" />
          <path d="M8 15v-4a2 2 0 0 1 4 0v4" />
          <rect x="4" y="4" width="16" height="16" rx="2" />
        </svg>
        <div class="text-2xl font-bold text-error">Resume Screening</div>
      </div>
      <div class="flex items-center gap-2 pe-3">
        <div v-if="data" class="text-info">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-bot preview-icon"
          >
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
          </svg>
        </div>
        <div v-else class="text-error">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-bot-off preview-icon"
          >
            <path d="M13.67 8H18a2 2 0 0 1 2 2v4.33" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M22 22 2 2" />
            <path
              d="M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586"
            />
            <path d="M9 13v2" />
            <path d="M9.67 4H12v2.33" />
          </svg>
        </div>
      </div>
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
            class="w-full rounded-md border-0 placeholder:text-dimmed cursor-not-allowed opacity-75 px-2.5 py-1.5 text-base/5 gap-1.5 text-highlighted bg-secondary/10 ring ring-inset ring-secondary/50 resize-none md:text-sm"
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
      class="flex justify-between text-secondary text-sm my-8 px-2 no-print"
    >
      <span>AI Resume Screening</span>
      <span>Ollama · Qwen · Quart · Vue</span>
    </footer>
  </div>
</template>
