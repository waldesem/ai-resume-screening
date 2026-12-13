<script setup lang="ts">
const { load } = defineProps<{ load: boolean }>();

const emit = defineEmits(["error", "update"]);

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

async function onChange(event: Event) {
  try {
    const file = event.target as HTMLInputElement;
    if (!file.files || file.files.length === 0) {
      return;
    }
    const text = await readCandidateFile(file.files[0]);
    emit("update", text);
  } catch (error) {
    emit("error", (error as Error).name, (error as Error).message);
  }
}

const items = [
  "Противоречия: внутренние противоречия в анкетных данных и карьерном треке",
  "Риски: кадровые, репутационные и деловые риски найма кандидата на должность",
  "Рекомендации: вывод о наличии рисков найма кандидата на работу",
];
</script>

<template>
  <div
    class="rounded-lg overflow-hidden bg-white ring ring-secondary/50 print:ring-0 print:rounded-none"
  >
    <div class="flex px-4 py-8 sm:px-6">
      <img
        src="/robot.jpeg"
        alt="AI-Robot"
        width="600"
        height="800"
        class="w-96 h-auto rounded-xl shadow-md opacity-75"
      />

      <div class="flex flex-col items-center text-secondary ps-8">
        <div class="font-bold text-5xl">
          AI Resume Screening
          <div class="text-xl font-semibold text-info/75">
            Сервис проверки анкеты кандидата
          </div>
          <div class="text-3xl pt-8">Проверяем:</div>
          <ul
            v-for="(item, idx) in items"
            :key="idx"
            class="list-outside list-disc text-xl ps-4 pt-4 font-semibold"
          >
            <li class="py-2">
              {{ item }}
            </li>
          </ul>
          <div class="text-3xl pt-8">Работает:</div>
          <div class="text-xl font-semibold pt-6">
            Qwen3 - семейство больших языковых моделей от компании Alibaba Cloud
          </div>
        </div>
      </div>
    </div>
    <div class="flex flex-col p-4 sm:p-6">
      <div class="text-center text-secondary pb-4">
        Для запуска проверки выберите файл для загрузки
      </div>
      <label
        class="bg-secondary/5 border border-secondary/50 gap-2 rounded-lg p-4 border-dashed hover:bg-secondary/20 cursor-pointer"
        for="json-file-input"
      >
        <div class="flex items-center justify-center text-xs text-secondary/90">
          Выберите JSON-файл
        </div>
      </label>

      <input
        id="json-file-input"
        tabindex="-1"
        type="file"
        accept=".json,application/json"
        required
        :disabled="load"
        @change="onChange"
        class="hidden"
      />
    </div>
  </div>
</template>
