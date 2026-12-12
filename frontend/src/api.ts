import type { Data, Conditions } from "./types";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/+$/,
  "",
);

const REQUEST_TIMEOUT_MS = 600_000;

export async function getHealth(): Promise<Response> {
  return await fetch(`${API_BASE_URL}/health`);
}

export async function screenPerson(
  candidate: Data & Conditions,
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(`${API_BASE_URL}/screening`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(candidate),
      signal: controller.signal,
    });
  } finally {
    window.clearTimeout(timer);
  }
}
