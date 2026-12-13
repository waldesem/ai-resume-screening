<script setup lang="ts">
import type { Schemas, Items } from "@/types";

const props = defineProps<{
  value: string | boolean | undefined;
  field: Schemas | Items;
}>();
</script>

<template>
  <!-- Если поле не имеет ключа -->
  <div v-if="!props.field.key">
    <div class="font-semibold text-secondary">{{ props.field.label }}</div>
  </div>
  <!-- Если поле имеет ключ -->
  <div v-else-if="value" class="grid grid-cols-3 text-secondary">
    <div :class="props.field.attr ?? ''">
      {{ props.field.label }}
    </div>
    <div class="col-span-2">
      {{
        props.field.foo ? props.field.foo(props.value as string) : props.value
      }}
    </div>
  </div>
</template>
