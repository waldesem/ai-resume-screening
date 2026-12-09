<script setup lang="ts">
import { computed, defineAsyncComponent } from "vue";
import { severityClass, severityLabel } from "@/utils";
import type { Contradictions } from "@/types";

const ReportNumber = defineAsyncComponent(() => import("./ReportNum.vue"));

const props = defineProps<{ contradictions: Contradictions }>();

const contradictions = computed(() => props.contradictions);

const severityCards = computed(() => [
  {
    label: "Критичные",
    value: contradictions.value.counts?.high ?? 0,
    color: "error",
  },
  {
    label: "Средние",
    value: contradictions.value.counts?.medium ?? 0,
    color: "warning",
  },
  {
    label: "Незначительные",
    value: contradictions.value.counts?.low ?? 0,
    color: "secondary",
  },
]);
</script>

<template>
  <div class="grid gap-3 pt-2">
    <ReportNumber num="1" label="Внутренние противоречия" />

    <div class="grid grid-cols-3 gap-3">
      <UAlert
        v-for="card in severityCards"
        :key="card.label"
        :color="card.color"
        :description="card.value.toString()"
        :title="card.label"
      />
    </div>

    <UAlert
      v-if="contradictions.summary"
      :title="contradictions.summary"
      color="primary"
    />

    <UAlert
      v-if="!contradictions.items?.length"
      icon="i-lucide-check-check"
      title="Формальных и смысловых противоречий не найдено."
      color="success"
    />

    <div v-else>
      <UCard
        v-for="(item, index) in contradictions.items"
        :key="index"
        :ui="{ header: 'border-none' }"
      >
        <template #header>
          <div class="flex justify-between">
            <UBadge
              :label="severityLabel(item.severity)"
              :color="severityClass(item.severity)"
            />
            <div class="justify-self-start font-semibold">
              {{ item.title || "Противоречие" }}
            </div>
          </div>
        </template>

        <div v-if="item.description">
          {{ item.description }}
        </div>
      </UCard>
    </div>
  </div>
</template>
