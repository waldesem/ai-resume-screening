<script setup lang="ts">
import { nextTick, ref } from "vue";
import { useAsyncState } from "@vueuse/core";

import { checkHealth, screenCandidate } from "./api";

import type { ScreeningReport } from "./types";

import ReportView from "./components/ReportView.vue";
import ScreenForm from "./components/ScreenForm.vue";

const toast = useToast();

const candidate = ref("");
const loading = ref(false);
const report = ref<ScreeningReport | null>(null);
const reportAnchor = ref<HTMLElement | null>(null);

const { state, executeImmediate } = useAsyncState(checkHealth(), false);

async function onSubmit(anketa: unknown): Promise<void> {
  loading.value = true;
  try {
    report.value = await screenCandidate(anketa);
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
  } finally {
    loading.value = false;
  }
}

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
        <UCard
          title="Проверка анкеты"
          description="Загрузите JSON-файл анкеты или вставьте JSON текстом"
          class="no-print"
        >
          <ScreenForm
            :candidate="candidate"
            :loading="loading"
            @update="candidate = $event"
            @submit="onSubmit"
          />
        </UCard>

        <UCard v-if="!report && !loading" class="my-4 text-center">
          <UIcon name="i-lucide-file-search" class="mx-auto text-secondary" />
          <p class="mt-2 font-semibold">Отчёт появится здесь</p>
          <p class="text-sm text-secondary">
            Загрузите JSON-анкету и нажмите «Проверить анкету».
          </p>
        </UCard>

        <div ref="reportAnchor" class="mt-4">
          <ReportView v-if="report" :report="report" />
        </div>
      </UMain>

      <UFooter class="text-sm text-secondary my-2 no-print">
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
