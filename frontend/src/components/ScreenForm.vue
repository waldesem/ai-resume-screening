<script setup lang="ts">
import { ref, watch } from "vue";

import { parseCandidate, readCandidateFile } from "../utils/candidate";

const props = defineProps<{
  candidate: string;
  loading: boolean;
}>();

const emit = defineEmits(["update", "submit", "reset"]);

const toast = useToast();

const file = ref<File | null>(null);

watch(file, async (selected) => {
  if (!selected) {
    return;
  }
  try {
    const text = await readCandidateFile(selected);
    emit("update", text);
  } catch (error) {
    onFormError((error as Error).message);
  }
});

function submit() {
  try {
    const candidate = parseCandidate(props.candidate);
    emit("submit", candidate);
  } catch (error) {
    onFormError((error as Error).message);
  }
}

function onFormError(message: string): void {
  toast.add({
    title: "Ошибка",
    description: message,
    color: "error",
  });
}
</script>

<template>
  <UForm :state="{ candidate }" @submit="submit">
    <div class="grid gap-3">
      <UFileUpload
        v-if="!candidate"
        v-model="file"
        accept=".json,application/json"
        label="Выберите/перенесите JSON-файл"
        description="Поддерживаются UTF-8, UTF-16 и Windows-1251"
        reset
        required
      />

      <UTextarea
        v-if="candidate"
        :value="candidate"
        :rows="8"
        :leading="loading"
        variant="outline"
        class="relative flex flex-col font-mono text-xs pb-2"
        placeholder='{"positionName": "...", "experience": []}'
        disabled
      />

      <div class="flex flex-wrap justify-between">
        <UBadge v-if="file" :label="file.name" color="secondary" />
        <UFieldGroup v-if="candidate" size="sm">
          <UButton
            label="Очистить"
            :loading="loading"
            type="reset"
            @click="
              emit('reset');
              file = null;
            "
          />
          <UButton
            :label="loading ? 'Анализируем…' : 'Проверить'"
            :loading="loading"
            type="submit"
          />
        </UFieldGroup>
      </div>
    </div>
  </UForm>
</template>
