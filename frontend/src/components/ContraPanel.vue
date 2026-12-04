<script setup lang="ts">
import { computed } from "vue";
import { severityClass, severityLabel } from "@/utils";
import type { Contradictions } from "@/types";
import ReportNumber from "./ReportNum.vue";

const {
  contradictions: { counts, items, has_contradictions, summary },
} = defineProps<{ contradictions: Contradictions }>();

const severityCards = computed(() => [
  { label: "Критичные", value: counts?.high ?? 0, color: "error" },
  { label: "Средние", value: counts?.medium ?? 0, color: "warning" },
  { label: "Незначительные", value: counts?.low ?? 0, color: "secondary" },
]);
</script>

<template>
  <div class="grid gap-3 pt-2">
    <ReportNumber num="1" label="Внутренние противоречия" />

    <UPageGrid>
      <UAlert
        v-for="card in severityCards"
        :key="card.label"
        :color="card.color"
        :description="card.value.toString()"
        :title="card.label"
      />
    </UPageGrid>

    <UAlert v-if="summary" :title="summary" color="primary" />

    <UAlert
      v-if="!has_contradictions"
      icon="i-lucide-check-check"
      title="Формальных и смысловых противоречий не найдено."
      color="success"
    />

    <div v-else>
      <UCard
        v-for="(item, index) in items"
        :key="`${item.code ?? 'item'}-${index}`"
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
            <UBadge
              color="secondary"
              variant="soft"
              class="uppercase"
              :label="item.source === 'llm' ? 'LLM' : 'правило'"
            />
          </div>
        </template>

        <div v-if="item.description">
          {{ item.description }}
        </div>
        <div v-if="item.fields?.length" class="mt-2 text-xs text-secondary">
          Поля: {{ item.fields.join(", ") }}
        </div>
      </UCard>
    </div>
  </div>
</template>
