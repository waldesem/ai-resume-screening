<script setup lang="ts">
import { computed, ref, watch } from "vue";

import { parseCandidate, readCandidateFile } from "../utils/candidate";

const props = defineProps<{
  candidate: string;
  loading: boolean;
}>();

const emit = defineEmits(["update", "submit"]);

const toast = useToast();

const file = ref<File | null>(null);

const jsonStatus = computed(() => {
  const text = props.candidate.trim();
  if (!text) {
    return { state: "secondary", label: "JSON не загружен" };
  }
  try {
    parseCandidate(text);
    return { state: "success", label: "JSON корректен" };
  } catch (error) {
    return { state: "error", label: (error as Error).message };
  }
});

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
        :rows="16"
        :leading="loading"
        variant="outline"
        class="relative flex flex-col font-mono text-xs pb-4"
        disabled
        placeholder='{"positionName": "...", "experience": []}'
      />

      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <UBadge :color="jsonStatus.state">
            {{ jsonStatus.label }}
          </UBadge>
          <span v-if="file" class="text-sm text-secondary">
            {{ file.name }}
          </span>
        </div>
        <UButton
          v-if="candidate"
          :disabled="loading || !candidate.trim()"
          :loading="loading"
          type="submit"
        >
          {{
            loading
              ? "Анализируем анкету…"
              : "Проверить анкету"
          }}
        </UButton>
      </div>
    </div>
  </UForm>
</template>
