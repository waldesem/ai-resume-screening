<script setup lang="ts">
import { ref } from "vue";

const emit = defineEmits(["submit", "error"]);

const file = ref<File | null>(null);

function parseCandidate(raw: string): object {
  const text = raw.trim().replace(/^\uFEFF/, "");
  if (!text) {
    throw new Error("Загрузите/перенесите JSON-файл в область загрузки.");
  }

  const data = JSON.parse(text);

  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Ожидался JSON-объект с данными анкеты.");
  }

  const nested = data.candidate;
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return nested;
  }
  return data;
}

async function readCandidateFile(file: File): Promise<string> {
  if (file.size > 1 * 1024 * 1024) {
    throw new Error("Файл слишком большой: максимум 1 МБ.");
  }

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const bomEncoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : null;
  const encodings = bomEncoding
    ? [bomEncoding, "utf-8", "windows-1251"]
    : ["utf-8", "windows-1251"];

  for (const encoding of encodings) {
    return new TextDecoder(encoding, { fatal: true })
      .decode(buffer)
      .replace(/^\uFEFF/, "");
  }
  throw new Error("Не удалось определить кодировку файла.");
}

async function onChange() {
  try {
    const text = await readCandidateFile(file.value as File);
    const parsed = parseCandidate(text);
    emit("submit", parsed);
  } catch (error) {
    emit("error", (error as Error).name, (error as Error).message);
    file.value = null;
  }
}
</script>

<template>
  <UCard
    title="Проверка анкеты"
    description="Загрузите JSON-файл анкеты или вставьте JSON текстом"
    class="no-print"
  >
    <UForm @change="onChange">
      <UFileUpload
        v-model="file"
        accept=".json,application/json"
        label="Выберите/перенесите JSON-файл"
        description="Поддерживаются UTF-8, UTF-16 и Windows-1251"
        reset
        required
      />
    </UForm>
  </UCard>
</template>
