<script setup lang="ts">
import { computed, PropType, ref } from "vue";
import type { ChartData } from "@nuxt/ui";
import type { CheckAnalysis, RiskAnalysis } from "@/types";

type Level = "high" | "medium" | "low";

const Lables: Record<Level, string> = {
  high: "Критично",
  medium: "Средне",
  low: "Незначительно",
};

const Colors: Record<Level, string> = {
  high: "error",
  medium: "warning",
  low: "secondary",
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

const chart = ref<ChartData[]>([
  { level: "high", value: data.items.high.length },
  { level: "medium", value: data.items.medium.length },
  { level: "low", value: data.items.low.length },
]);

const overallSeverity = computed(() => {
  if (data.items.high.length > 0) return "error";
  if (data.items.medium.length > 0) return "warning";
  return "secondary";
});
</script>

<template>
  <div class="grid gap-3 pt-2">
    <div class="text-xl font-semibold">{{ header }}</div>

    <UAlert :title="data.summary" :color="overallSeverity" />

    <UChart
      type="donut"
      :data="chart"
      :colors="['error', 'warning', 'secondary']"
      index="level"
      :categories="['value']"
      legend
    />

    <UCard
      v-for="(value, key, index) in data.items"
      :key="index"
      :ui="{ header: 'border-none' }"
    >
      <template #header>
        <UBadge :label="Lables[key]" :color="Colors[key]" />
      </template>

      <div v-for="(val, idx) in value" :key="idx">
        <UAlert
          :title="val.title"
          :description="val.description"
          :color="Colors[key]"
        />
      </div>
    </UCard>
  </div>
</template>
