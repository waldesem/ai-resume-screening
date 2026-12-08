"""Quart-бэкенд проверки анкет кандидатов."""

from __future__ import annotations

import os

from quart import Quart, jsonify, request

from app.agents.screen_agent import screen_candidate

app = Quart(__name__, static_folder="static", static_url_path="/static")

# Ограничиваем размер запроса (анкета в JSON не должна быть больше 5 МБ).
app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024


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

    report = await screen_candidate(data)
    return jsonify(report)


def run() -> None:
    app.run(
        host=os.getenv("HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", "5000")),
        debug=os.getenv("DEBUG", "0").lower() in {"1", "true", "yes"},
    )
