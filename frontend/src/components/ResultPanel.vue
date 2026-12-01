<script setup lang="ts">
import ReportNumber from "./ReportNumber.vue";

import type { AnalysisError } from "../types";

const { color, title, errors } = defineProps({
  color: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  errors: {
    type: Array<AnalysisError>,
    default: () => [],
  },
});
</script>

<template>
  <ReportNumber num="3" label="Рекомендация" />

  <UAlert icon="i-lucide-lightbulb" :color="color" :title="title" />

  <UAlert
    v-if="errors.length"
    title="Часть LLM-анализа не выполнена:"
    color="error"
  >
    <template #description>
      <ul>
        <li v-for="(error, index) in errors" :key="index">
          <code>{{ error.stage || "unknown" }}</code
          >: {{ error.message }}
        </li>
      </ul>
    </template>
  </UAlert>
</template>
