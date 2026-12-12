<script setup lang="ts">
import { computed, defineAsyncComponent, PropType } from "vue";
import type { CheckAnalysis, RiskAnalysis } from "@/types";

const ChartElement = defineAsyncComponent(
  () => import("@/components/ChartElement.vue"),
);

type Level = "high" | "medium" | "low";

const Lables: Record<Level, string> = {
  high: "Критично:",
  medium: "Среднее:",
  low: "Незначительно:",
};

const { data, header } = defineProps({
  data: {
    type: Object as PropType<CheckAnalysis | RiskAnalysis>,
    required: true,
  },
  header: {
    type: String,
    required: true,
  },
});

const sum = computed(
  () =>
    data.items.high.length + data.items.medium.length + data.items.low.length,
);

const countPercent = (value: number) =>
  Math.floor((value ? value / sum.value : 0) * 100);

const chart = computed(() => [
  {
    label: "high",
    value: countPercent(data.items.high.length),
    color: "bg-error",
  },
  {
    label: "medium",
    value: countPercent(data.items.medium.length),
    color: "bg-info",
  },
  {
    label: "low",
    value: countPercent(data.items.low.length),
    color: "bg-secondary",
  },
]);
</script>

<template>
  <div class="grid gap-y-3 pt-2">
    <div class="text-xl font-semibold text-secondary">{{ header }}</div>

    <div v-if="sum" class="flex justify-center my-2 no-break">
      <ChartElement :items="chart" />
    </div>

    <template v-for="(value, key, index) in data.items" :key="index">
      <div v-if="value.length" class="font-semibold text-secondary">
        {{ Lables[key] }}
      </div>
      <ul
        v-for="(val, idx) in value"
        :key="idx"
        class="list-inside list-disc text-sm text-secondary/90"
      >
        <li class="no-break">{{ `${val.title}: ${val.description}` }}</li>
      </ul>
    </template>
  </div>
</template>
