<script setup lang="ts">
import { defineAsyncComponent, onMounted, ref } from "vue";
import { getHealth, screenPerson } from "./api.ts";
import type { ScreeningReport } from "./types";

const ReportView = defineAsyncComponent(
  () => import("./components/ReportView.vue"),
);
const ScreenForm = defineAsyncComponent(
  () => import("./components/ScreenForm.vue"),
);

const welcome = {
  title: "Добро пожаловать в AI Resume Screening",
  description: "Для начала работы загрузите данные анкеты",
  color: "success",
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
      onAlert("Ошибка", "Не удалось получить данные", "error");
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

function onAlert(title: string, description: string, color: string = "error") {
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
  <UApp>
    <UContainer>
      <header class="flex items-center gap-2 my-5 no-print">
        <UIcon name="i-lucide-cpu-ai" class="text-primary" size="32" />
        <div class="text-xl font-bold text-error ms-2">Resume Screening</div>
      </header>
      <UMain>
        <div class="grid gap-y-3">
          <ScreenForm @error="onAlert" @reset="onReset" @submit="onSubmit" />

          <UAlert
            class="no-print"
            v-bind="alert"
            icon="i-lucide-cpu-ai"
            :actions="[
              {
                label: 'Очистить',
                color: alert.color,
                variant: 'solid',
                onClick: () => onReset,
              },
            ]"
          />

          <ReportView v-if="report" :report="report" @error="onAlert" />

          <UTextarea
            v-else
            :value="JSON.stringify(data, null, 2)"
            :rows="32"
            variant="subtle"
            class="w-full no-print"
            disabled
            autoresize
          />
        </div>
      </UMain>

      <UFooter class="text-secondary text-sm my-4 no-print">
        <template #left>AI Resume Screening</template>
        <template #right>Ollama · Qwen · Quart · Vue</template>
      </UFooter>
    </UContainer>
  </UApp>
</template>
