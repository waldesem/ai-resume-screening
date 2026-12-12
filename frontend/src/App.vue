<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref } from "vue";
import { CpuAi, Bot, BotOff } from "@lucide/vue";
import { getHealth, screenPerson } from "./api.ts";
import type { Conditions, Data, ScreeningReport } from "./types";

const AlertElement = defineAsyncComponent(
  () => import("./components/AlertElement.vue"),
);
const ResumeView = defineAsyncComponent(
  () => import("./components/ResumeView.vue"),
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

const resume = ref<(Data & Conditions) | null>(null);

const report = ref<ScreeningReport | null>(null);

const data = ref<string | null>(null);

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

async function onSubmit(candidate: Data & Conditions) {
  resume.value = candidate;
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
      <div class="flex items-center gap-2">
        <CpuAi size="32" class="text-info" />
        <div class="text-2xl font-bold text-error">Resume Screening</div>
      </div>
      <div class="flex items-center gap-2 pe-3">
        <Bot v-if="data" class="text-info" />
        <BotOff v-else class="text-error" />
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

        <ResumeView v-if="resume" :datas="resume" />

        <div v-else class="relative inline-flex items-center">
          <textarea
            rows="36"
            class="w-full rounded-md border-0 placeholder:text-secondary/50 opacity-75 px-2.5 py-1.5 gap-1.5 bg-secondary/5 ring ring-inset ring-secondary/50 resize-none md:text-sm"
            disabled
            :value="
              data
                ? JSON.stringify(data, null, 2)
                : `{'position': 'Software Engineer', 'department': 'Департамент разработки', 'experience': [...], ...}`
            "
            style=""
          />
        </div>

        <ReportView v-if="report" :report="report" @error="onAlert" />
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
