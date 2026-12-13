<script setup lang="ts">
import { nextTick, onMounted, ref, shallowRef, useTemplateRef } from "vue";
import { getHealth, screenPerson } from "./api.ts";
import type { Alert, Colors, Conditions, Data, ScreeningReport } from "./types";

const alert = ref<Alert>({
  title: "Добро пожаловать в AI Resume Screening",
  description: "Для начала работы загрузите данные анкеты",
  color: "secondary",
});
const data = shallowRef<string | null>(null);
const report = shallowRef<ScreeningReport | null>(null);
const text = shallowRef<string | null>(null);
const load = ref(false);

const alertRef = useTemplateRef("alert");
const reportRef = useTemplateRef("report");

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
  try {
    load.value = true;
    onAlert("Анализ анкеты", "Идет анализ анкеты...", "warning");
    alertRef.value?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    const response = await screenPerson(candidate);
    if (response.ok) {
      report.value = (await response.json()) as ScreeningReport;
      onAlert("Анализ анкеты", "Анализ анкеты завершен", "success");
      await nextTick();
      reportRef.value?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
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
  } finally {
    load.value = false;
  }
}

function onUpdate(raw: string) {
  text.value = raw;
  alert.value = {
    title: "Анкета успешно загружена",
    description: "Вы можее отправить анкету на проверку",
    color: "info",
  };
}

function onAlert(title: string, description: string, color: Colors = "error") {
  alert.value = {
    title: title,
    description: description,
    color: color,
  };
}
</script>

<template>
  <div class="max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8">
    <HeaderView :data="data" />
    <main class="min-h-[calc(100vh-var(--ui-header-height))]">
      <div class="grid gap-y-3">
        <ScreenView :load="load" @error="onAlert" @update="onUpdate" />

        <div ref="alert" class="no-print">
          <AlertElement
            :title="alert.title"
            :description="alert.description"
            :color="alert.color"
          />
        </div>

        <ResumeView
          v-if="text"
          :text="text"
          :load="load"
          @submit="onSubmit"
          @error="onAlert"
        />

        <TextView v-else :data="data" />

        <div ref="report">
          <ReportView v-if="report" :report="report" @error="onAlert" />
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
