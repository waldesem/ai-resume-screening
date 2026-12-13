<script setup lang="ts">
import { computed } from "vue";
import { schema } from "@/schemas";
import type { Conditions, Data } from "@/types";

const { text, load } = defineProps<{
  text: string;
  load: boolean;
}>();

const emit = defineEmits(["error", "submit"]);

const parsed = computed(() => parseCandidate(text));

function parseCandidate(raw: string): Conditions & Data {
  const text = raw.trim().replace(/^\uFEFF/, "");
  if (!text) {
    emit("error", "Ошибка", "Файл не содержит данных.");
  }

  const data = JSON.parse(text);

  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    emit("error", "Ошибка", "Ожидался JSON-объект с данными анкеты.");
  }

  const nested = data.candidate;
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return nested;
  }
  return data;
}
</script>

<template>
  <div
    class="rounded-lg overflow-hidden bg-white ring ring-secondary/50 print:ring-0 print:rounded-none"
  >
    <div class="grid gap-3 p-4 sm:px-6">
      <template v-for="(fields, index) of schema" :key="index">
        <!--Если есть поле со списком ключей -->
        <div v-if="fields.keys" :class="fields.attr">
          {{ fields.keys.map((key) => parsed?.[key as keyof Data]).join(" ") }}
        </div>

        <!-- Если есть поле items с дочерними полями -->
        <template v-else-if="fields.items">
          <!--Если есть непустой список с данными -->
          <div v-if="parsed[fields.key as keyof Conditions].length">
            <div class="underline font-semibold">
              {{ fields.label }}
            </div>
          </div>

          <template
            v-for="(data, idx) in parsed[fields.key as keyof Conditions]"
            :key="idx"
          >
            <template v-for="(field, i) in fields.items" :key="i">
              <DivRow
                :value="data[field.key as keyof typeof data]"
                :field="field"
              />
            </template>
          </template>
        </template>

        <!-- Если нет поле items -->
        <DivRow
          v-else
          :value="parsed[fields.key as keyof Data]"
          :field="fields"
        />
      </template>
      <button
        type="button"
        class="rounded-md font-medium items-center transition-colors px-2.5 py-1.5 text-sm w-full justify-center ring ring-inset ring-info/50 text-info hover:bg-info/50 no-print"
        :disabled="load"
        @click="emit('submit', parsed)"
      >
        <span class="truncate">Отправить анкету</span>
      </button>
    </div>
  </div>
</template>
