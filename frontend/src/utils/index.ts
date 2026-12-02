const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function parseCandidate(raw: string): unknown {
  const text = raw.trim().replace(/^\uFEFF/, "");
  if (!text) {
    throw new Error("Загрузите/перенесите JSON-файл в область загрузки.");
  }

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new Error(`Некорректный JSON: ${(error as Error).message}`, {
      cause: error,
    });
  }

  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Ожидался JSON-объект с данными анкеты.");
  }

  const record = data as Record<string, unknown>;
  const nested = record.candidate;
  if (nested && typeof nested === "object" && !Array.isArray(nested)) {
    return nested;
  }
  return record;
}

export async function readCandidateFile(file: File): Promise<string> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Файл слишком большой: максимум 5 МБ.");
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
    try {
      return new TextDecoder(encoding, { fatal: true })
        .decode(buffer)
        .replace(/^\uFEFF/, "");
    } catch {
      // Пробуем следующую кодировку.
    }
  }
  throw new Error("Не удалось определить кодировку файла.");
}

function downloadBlob(content: BlobPart, filename: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadJson(data: unknown, filename: string): void {
  downloadBlob(
    JSON.stringify(data, null, 2),
    filename,
    "application/json;charset=utf-8",
  );
}

const VERDICT_LABELS: Record<string, string> = {
  suitable: "Соответствует",
  partially_suitable: "Частично соответствует",
  not_suitable: "Не соответствует",
  unknown: "Не оценено",
};

const SEVERITY_LABELS: Record<string, string> = {
  high: "Критично",
  medium: "Средне",
  low: "Незначительно",
};

const CONFIDENCE_LABELS: Record<string, string> = {
  high: "высокая",
  medium: "средняя",
  low: "низкая",
};

export function verdictLabel(verdict?: string | null): string {
  if (!verdict) {
    return "—";
  }
  return VERDICT_LABELS[verdict] ?? verdict;
}

export function verdictClass(
  verdict?: string | null,
): "success" | "warning" | "error" | "secondary" {
  switch (verdict) {
    case "suitable":
      return "success";
    case "partially_suitable":
      return "warning";
    case "not_suitable":
      return "error";
    default:
      return "secondary";
  }
}

export function severityLabel(severity?: string | null): string {
  if (!severity) {
    return "—";
  }
  return SEVERITY_LABELS[severity] ?? severity;
}

export function severityClass(
  severity?: string | null,
): "error" | "warning" | "secondary" {
  switch (severity) {
    case "high":
      return "error";
    case "medium":
      return "warning";
    default:
      return "secondary";
  }
}

export function confidenceLabel(confidence?: string | null): string {
  if (!confidence) {
    return "—";
  }
  return CONFIDENCE_LABELS[confidence] ?? confidence;
}
