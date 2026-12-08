"""Оркестратор проверки анкеты."""

from __future__ import annotations

import logging
from datetime import datetime
from typing import Any

from pydantic import ValidationError

from src.markitdown.markdown import to_markdown_from_pydantic
from src.model.client import LLMError, chat_json, get_model
from src.model.prompts import CONTRADICTION_CHECK, RISK_EVALUATION
from src.schema.schemas import Checks, PersonData, Profile, Risks, ScreenReport

logger = logging.getLogger(__name__)


async def analyze_contradictions(candidate_md: str) -> Checks:
    """Ищет смысловые противоречия."""
    prompt = CONTRADICTION_CHECK.format(candidate_md=candidate_md)
    # Выполняем запрос к LLM
    content = await chat_json(prompt)
    return Checks.model_validate_json(content)


async def evaluate_risks(candidate_md: str, checks_md: str) -> Risks:
    """Оценивает соответствие профиля кандидата должности через LLM."""
    prompt: str = RISK_EVALUATION.format(
        candidate_md=candidate_md,
        checks_md=checks_md,
    )
    content = await chat_json(prompt)
    return Risks.model_validate_json(content)


async def screen_candidate(data: dict[str, Any]) -> dict[str, Any]:
    """Полный цикл проверки анкеты и формирования отчёта."""
    try:
        candidate = Profile.model_validate(data, extra="allow")
        candidate_md = to_markdown_from_pydantic(candidate)
        checks = await analyze_contradictions(candidate_md)
        checks_md = to_markdown_from_pydantic(checks)
        risks = await evaluate_risks(candidate_md, checks_md)

        screening_report = ScreenReport(
            generated_at=datetime.now().date(),
            model=get_model(),
            candidate=PersonData(
                fullname=candidate.full_name,
                position=candidate.position_name,
                department=candidate.department or None,
            ),
            checks=checks,
            risks=risks,
            error=None,
        )
        return screening_report.model_dump()

    except (*LLMError, ValidationError) as exc:
        logger.warning(exc)
        return {
            "generated_at": None,
            "model": None,
            "candidate": None,
            "checks": None,
            "risks": None,
            "error": exc,
        }
