<script setup lang="ts">
const emit = defineEmits(["submit", "error"]);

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

async function onChange(event: Event) {
  try {
    const file = event.target as HTMLInputElement;
    if (!file.files || file.files.length === 0) {
      return;
    }
    const text = await readCandidateFile(file.files[0]);
    const parsed = parseCandidate(text);
    emit("submit", parsed);
  } catch (error) {
    emit("error", (error as Error).name, (error as Error).message);
  }
}
</script>

<template>
  <div
    class="rounded-lg overflow-hidden bg-gray-50 ring ring-gray-500/50 divide-y divide-gray-500/50 no-print"
  >
    <div class="p-4 sm:px-6">
      <div class="text-highlighted font-semibold text-gray-800">
        Проверка анкеты
      </div>
      <div class="mt-1 text-gray-800 text-sm">Загрузите JSON-файл анкеты</div>
    </div>

    <div class="relative flex flex-col p-4 sm:p-6">
      <label
        class="w-full flex-1 bg-gray-50 border border-gray-500/50 flex flex-col gap-2 items-stretch justify-center rounded-lg transition-[background] ease-out p-4 text-sm border-dashed data-[dragging=true]:bg-elevated/25 outline-sky-500/25 focus-visible:outline-3 focus-visible:border-sky-500 hover:bg-elevated/25 cursor-pointer"
        for="json-file-input"
      >
        <div
          class="flex flex-col items-center justify-center text-center px-4 py-3"
        >
          <div class="font-medium text-gray-800 mt-2">Выберите JSON-файл</div>
        </div>
      </label>

      <input
        id="json-file-input"
        tabindex="-1"
        type="file"
        accept=".json,application/json"
        required
        @change="onChange"
        class="hidden"
      />
    </div>
  </div>
</template>
