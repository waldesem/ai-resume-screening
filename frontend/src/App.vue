<script setup lang="ts">
import { defineAsyncComponent, nextTick, ref } from "vue";
import { useAsyncState } from "@vueuse/core";

import { checkHealth, screenCandidate } from "./api";

import { TimelineItem } from "@nuxt/ui";
import type { ScreeningReport } from "./types";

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

const { state, executeImmediate } = useAsyncState(checkHealth(), false);

async function onSubmit(anketa: unknown): Promise<void> {
  loading.value = true;
  active.value = "analyze";
  try {
    report.value = await screenCandidate(anketa);
    active.value = "report";
    toast.add({
      title: "Успех",
      description: "Анкета обработана",
      color: "success",
    });
    await nextTick();
    reportAnchor.value?.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    toast.add({
      title: "Ошибка",
      description: err instanceof Error ? err.message : String(err),
      color: "error",
    });
    active.value = "";
  } finally {
    loading.value = false;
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
        <UButton
          :icon="state ? 'i-lucide-bot' : 'i-lucide-bot-off'"
          :label="state ? 'online' : 'offline'"
          :color="state ? 'info' : 'error'"
          variant="outline"
          class="rounded-xl"
          @click="executeImmediate"
        />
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
          <span>FastAPI · Ollama · Qwen · Vue</span>
        </template>
      </UFooter>
    </UContainer>
  </UApp>
</template>
