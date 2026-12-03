"""Quart-бэкенд проверки анкет кандидатов."""

import ollama
from pydantic import ValidationError
from quart import Quart, abort, jsonify, request


from app.agents.screening_agent import screen_candidate
from app.schema.schemas import ScreeningRequest

app = Quart(__name__, static_folder="static", static_url_path="/static")


@app.get("/")
@app.get("/<path:path>")
async def send_static(path: str = "index.html"):
    return await app.send_static_file(path)


@app.get("/health")
async def check_health():
    """Проверка доступности backend."""
    if ollama.ps() or ollama.list():
        return jsonify({"status": "ok"})
    return abort(404)


@app.post("/screening")
async def screen_data():
    """Проверяет анкету кандидата и возвращает структурированный отчёт."""
    date = await request.get_json()
    try:
        payload = ScreeningRequest(**date)
    except ValidationError as e:
        app.logger.error(e)
        return abort(400)
    else:
        report = await screen_candidate(payload.candidate)
        return jsonify({"content": report})


def run():
    app.run()
