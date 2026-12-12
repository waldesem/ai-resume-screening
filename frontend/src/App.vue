<script setup lang="ts">
import { nextTick, onMounted, ref, shallowRef, useTemplateRef } from "vue";
import { getHealth, screenPerson } from "./api.ts";
import type { Conditions, Data, ScreeningReport } from "./types";

const welcome = {
  title: "Добро пожаловать в AI Resume Screening",
  description: "Для начала работы загрузите данные анкеты",
  color: "success",
};

const alert = ref(welcome);
const resume = shallowRef<(Data & Conditions) | null>(null);
const report = shallowRef<ScreeningReport | null>(null);
const data = shallowRef<string | null>(null);

const refBlocks = {
  alertRef: useTemplateRef("alert"),
  resumeRef: useTemplateRef("resume"),
  reportRef: useTemplateRef("report"),
};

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
  scrollToBlock("alert");
  resume.value = candidate;
  try {
    onAlert("Анализ анкеты", "Идет анализ анкеты...", "info");
    scrollToBlock("resume");
    const response = await screenPerson(candidate);
    if (response.ok) {
      onAlert("Анализ анкеты", "Анализ анкеты завершен", "success");
      report.value = (await response.json()) as ScreeningReport;
      scrollToBlock("report");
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

async function scrollToBlock(block: string) {
  await nextTick();
  refBlocks[block as keyof typeof refBlocks].value?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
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
    <HeaderView :data="data" />
    <main class="min-h-[calc(100vh-var(--ui-header-height))]">
      <div class="grid gap-y-3">
        <ScreenView @error="onAlert" @reset="onReset" @submit="onSubmit" />

        <AlertElement
          ref="alert"
          :title="alert.title"
          :description="alert.description"
          :color="alert.color"
          attr="no-print"
        />

        <ResumeView ref="resume" v-if="resume" :datas="resume" />

        <TextView v-else :data="data" />

        <ReportView
          ref="report"
          v-if="report"
          :report="report"
          @error="onAlert"
        />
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
