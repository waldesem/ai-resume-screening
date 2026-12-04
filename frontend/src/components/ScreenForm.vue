<script setup lang="ts">
import { ref, watch } from "vue";
import { parseCandidate, readCandidateFile } from "@/utils";

const { candidate, activity } = defineProps<{
  candidate: string;
  activity: string | null;
}>();

const emit = defineEmits(["update", "submit", "reset"]);

const toast = useToast();

const file = ref<File | null>(null);

watch(file, async (newValue) => {
  if (newValue) {
    try {
      const text = await readCandidateFile(newValue);
      emit("update", text);
    } catch (error) {
      onFormError((error as Error).message);
    }
  }
});

function submit() {
  try {
    const parsed = parseCandidate(candidate);
    emit("submit", parsed);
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
  <UCard
    title="Проверка анкеты"
    description="Загрузите JSON-файл анкеты или вставьте JSON текстом"
    class="no-print"
    :ui="{ header: 'border-none pb-1' }"
  >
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
          :loading="activity === 'analyze'"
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
              :loading="activity === 'analyze'"
              type="reset"
              @click="
                emit('reset');
                file = null;
              "
            />
            <UButton
              :label="activity === 'analyze' ? 'Анализируем…' : ' Проверить  '"
              :disabled="activity === 'analyze'"
              type="submit"
            />
          </UFieldGroup>
        </div>
      </div>
    </UForm>
  </UCard>
</template>
