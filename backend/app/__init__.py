"""Quart-бэкенд проверки анкет кандидатов."""

from __future__ import annotations

import os

from pydantic import ValidationError
from quart import Quart, jsonify, request

from app.agents.screening_agent import screen_candidate
from app.model.client import LLMError, get_model
from app.schema.schemas import ScreeningRequest

app = Quart(__name__, static_folder="static", static_url_path="/static")

# Ограничиваем размер запроса (анкета в JSON не должна быть больше 5 МБ).
app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024


@app.get("/health")
async def health():
    """Проверка живости сервиса."""
    return jsonify({"status": "ok", "model": get_model()})


@app.get("/")
@app.get("/<path:path>")
async def send_static(path: str = "index.html"):
    return await app.send_static_file(path)


@app.post("/screening")
async def screen_data():
    """Проверяет анкету кандидата и возвращает структурированный отчёт."""
    data = await request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Ожидался JSON-объект с анкетой кандидата"}), 400

    try:
        payload = ScreeningRequest(**data)
    except ValidationError as exc:
        app.logger.error("Некорректная анкета: %s", exc)
        details = [
            {"loc": list(item.get("loc", [])), "msg": item.get("msg")}
            for item in exc.errors(include_url=False)
        ]
        return jsonify({"error": "Некорректная анкета", "details": details}), 400

    try:
        report = await screen_candidate(payload.candidate)
    except LLMError as exc:
        app.logger.error("Ошибка вызова LLM: %s", exc)
        return (
            jsonify(
                {
                    "error": "Сервис анализа временно недоступен",
                    "details": str(exc),
                }
            ),
            503,
        )

    return jsonify(report)


def run() -> None:
    app.run(
        host=os.getenv("HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", "5000")),
        debug=os.getenv("DEBUG", "0").lower() in {"1", "true", "yes"},
    )
