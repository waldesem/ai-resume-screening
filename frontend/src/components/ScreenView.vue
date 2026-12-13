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
</script>

<template>
  <div
    class="rounded-lg overflow-hidden bg-white ring ring-secondary/50 divide-y divide-secondary/50 no-print"
  >
    <div class="p-4 sm:px-6">
      <div class="text-highlighted font-semibold text-secondary">
        Проверка анкеты
      </div>
      <div class="mt-1 text-secondary/90 text-sm">
        Загрузите JSON-файл анкеты
      </div>
    </div>

    <div class="flex flex-col p-4 sm:p-6">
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
