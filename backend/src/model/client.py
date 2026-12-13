"""Обёртка над локальной LLM через Ollama."""

from __future__ import annotations

from typing import Literal

from ollama import AsyncClient

from src.model.prompts import SYSTEM_PROMPT
from src.schema.schemas import CheckAnalysis, RiskAnalysis

DEFAULT_LLM = "hf.co/Qwen/Qwen3-8B-GGUF:Q4_K_M"


client = AsyncClient()

schemas = Literal["checks", "risks"]


async def chat_json(prompt: str, schema: schemas) -> str:
    """Отправляет промпт в Ollama и возвращает сырой JSON-ответ модели.

    Ответ возвращается строкой; разбор в Pydantic-модель выполняет вызывающий код.
    """
    messages = [
        {"role": "system", "content": SYSTEM_PROMPT},
        {"role": "user", "content": prompt},
    ]

    format = (
        CheckAnalysis.model_json_schema()
        if schema == "checks"
        else RiskAnalysis.model_json_schema()
    )

    temperature = 0.3 if schema == "checks" else 0.5

    response = await client.chat(
        model=DEFAULT_LLM,
        messages=messages,
        format=format,
        options={"num_ctx": 8192, "temperature": temperature},
        think=False,
    )
    return (response.get("message") or {}).get("content", "")
