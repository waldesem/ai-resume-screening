<script setup lang="ts">
import { defineAsyncComponent, nextTick, ref } from "vue";

import { TimelineItem } from "@nuxt/ui";
import type { ScreeningReport } from "./types";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

const ReportView = defineAsyncComponent(
  () => import("./components/ReportView.vue"),
);
const ScreenForm = defineAsyncComponent(
  () => import("./components/ScreenForm.vue"),
);

const toast = useToast();

const active = ref<string>("");
const candidate = ref("");
const loading = ref(false);
const report = ref<ScreeningReport | null>(null);
const reportAnchor = ref<HTMLElement | null>(null);

async function onSubmit(candidate: unknown) {
  loading.value = true;
  active.value = "analyze";
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 600_000);
  try {
    const response = await fetch(`${API_BASE_URL}/screening`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ candidate }),
      signal: controller.signal,
    });

    if (response.ok) {
      active.value = "report";
      report.value = (await response.json()) as ScreeningReport;
      toast.add({
        title: "Успех",
        description: "Анкета обработана",
        color: "success",
      });
      await nextTick();
      reportAnchor.value?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      toast.add({
        title: "Ошибка",
        description: "Сервер вернул неожиданный статус.",
        color: "error",
      });
      active.value = "";
    }
  } catch (err) {
    toast.add({
      title: "Ошибка",
      description: err instanceof Error ? err.message : String(err),
      color: "error",
    });
    active.value = "";
  } finally {
    loading.value = false;
    window.clearTimeout(timer);
  }
}

const items: TimelineItem[] = [
  {
    title: "Загрузка файла",
    description: "Загрузите или перетащить файл с расширением .json.",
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
</script>

<template>
  <UApp>
    <UContainer>
      <header class="flex items-center justify-between my-5 no-print">
        <div class="flex items-center gap-2 text-primary">
          <UIcon name="i-lucide-cpu-ai" size="32" />
          <div class="text-xl font-bold text-error">Resume Screening</div>
        </div>
      </header>
      <UMain>
        <div class="grid gap-3">
          <UCard
            title="Проверка анкеты"
            description="Загрузите JSON-файл анкеты или вставьте JSON текстом"
            class="no-print"
            :ui="{ header: 'border-none pb-1' }"
          >
            <ScreenForm
              :candidate="candidate"
              :loading="loading"
              @update="
                candidate = $event;
                active = 'upload';
              "
              @reset="
                candidate = '';
                active = '';
                report = null;
              "
              @submit="onSubmit"
            />
          </UCard>

          <UCard class="no-print">
            <UTimeline
              v-model="active"
              :items="items"
              orientation="horizontal"
              :ui="{
                item: 'items-center text-center',
                container: 'relative w-full justify-center',
                separator: 'absolute start-1/2 top-1/2 w-full flex-none',
                indicator: 'relative z-10',
                wrapper: 'pe-0',
              }"
            />
          </UCard>

          <div ref="reportAnchor">
            <ReportView v-if="report" :report="report" />
          </div>
        </div>
      </UMain>

      <UFooter class="text-sm text-secondary my-4 no-print">
        <template #left>
          <span>AI Resume Screening</span>
        </template>
        <template #right>
          <span>Quart · Ollama · Qwen · Vue</span>
        </template>
      </UFooter>
    </UContainer>
  </UApp>
</template>
