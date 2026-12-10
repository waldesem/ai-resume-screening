"""Quart-бэкенд проверки анкет кандидатов."""

from __future__ import annotations

from ollama import RequestError, ResponseError
from pydantic import ValidationError
from quart import Quart, jsonify, request

from src.model.agents import screen_candidate
from src.schema.schemas import Profile


async def create_app() -> Quart:
    app = Quart(__name__, static_folder="static", static_url_path="/static")

    # Ограничиваем размер запроса (анкета в JSON не должна быть больше 1 МБ).
    app.config["MAX_CONTENT_LENGTH"] = 1 * 1024 * 1024

    @app.get("/")
    @app.get("/<path:path>")
    async def send_static(path: str = "index.html"):
        return await app.send_static_file(path)

    @app.get("/health")
    async def health_check():
        return jsonify(Profile.model_json_schema())

    @app.post("/screening")
    async def screen_data():
        """Проверяет анкету кандидата и возвращает структурированный отчёт."""
        data = await request.get_json(silent=True)
        report = await screen_candidate(data)
        return jsonify(report)

    @app.errorhandler(ValidationError)
    def handle_validation_error(exc):
        app.logger.warning("Validation error: %s", exc)
        return jsonify({"error": "Invalid request", "details": str(exc)}), 400

    @app.errorhandler(RequestError)
    @app.errorhandler(ResponseError)
    def handle_llm_error(exc):
        app.logger.error("LLM error: %s", exc)
        return jsonify({"error": "External service failed"}), 503

    return app
