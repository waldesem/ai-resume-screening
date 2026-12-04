const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

export async function screenPerson(candidate: unknown): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 600_000);
  const response = await fetch(`${API_BASE_URL}/screening`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ candidate }),
    signal: controller.signal,
  });
  window.clearTimeout(timer);
  return response;
}
