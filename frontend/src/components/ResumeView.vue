<script setup lang="ts">
import { schema } from "@/schemas";
import type { Conditions, Data } from "@/types";

const props = defineProps<{
  datas: Data & Conditions;
}>();
</script>

<template>
  <div class="rounded-lg overflow-hidden bg-white ring ring-secondary/50">
    <div class="grid gap-2 p-4 sm:px-6">
      <template v-for="fields of schema">
        <!--Если есть поле со списком ключей -->
        <div v-if="fields.keys" :class="fields.attr">
          {{
            fields.keys.map((key) => props.datas?.[key as keyof Data]).join(" ")
          }}
        </div>

        <!-- Если есть поле items с дочерними полями -->
        <template v-else-if="fields.items">
          <!--Если есть непустой список с данными -->
          <div v-if="props.datas[fields.key as keyof Conditions].length">
            <div class="underline font-semibold">
              {{ fields.label }}
            </div>
          </div>

          <template v-for="data in props.datas[fields.key as keyof Conditions]">
            <template v-for="field in fields.items">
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
          :value="props.datas[fields.key as keyof Data]"
          :field="fields"
        />
      </template>
    </div>
  </div>
</template>
