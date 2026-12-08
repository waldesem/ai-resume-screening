"""Оркестратор проверки анкеты: правила + LLM-противоречия + соответствие."""

from __future__ import annotations

import logging
from datetime import datetime
from typing import Any

from pydantic import ValidationError

from app.agents.check_agent import analyze_contradictions
from app.agents.risk_agent import evaluate_fit
from app.model.client import LLMError, get_model
from app.schema.schemas import (
    CandidateProfile,
    ContradictionRequest,
    RiscRequest,
    ScreeningReport,
)

logger = logging.getLogger(__name__)


async def screen_candidate(candidate: CandidateProfile) -> dict[str, Any]:
    """Полный цикл проверки анкеты и формирования отчёта."""
    checks: ContradictionRequest | None = None
    risks: RiscRequest | None = None
    errors: list[dict[str, str]] = []

    try:
        checks = await analyze_contradictions(candidate)
    except (LLMError, ValidationError) as exc:
        logger.warning("Не удалось проанализировать противоречия: %s", exc)
        errors.append({"stage": "contradictions", "message": str(exc)})

    try:
        risks = await evaluate_fit(candidate, checks)
    except (LLMError, ValidationError) as exc:
        logger.warning("Не удалось оценить риски: %s", exc)
        errors.append({"stage": "fit", "message": str(exc)})

    try:
        screening_report = ScreeningReport(
            generated_at=datetime.now(),
            model=get_model(),
            candidate=candidate,
            checks=checks,
            risks=risks,
            errors=errors,
        )
        return screening_report.model_dump()
    except ValidationError as exc:
        logger.warning("Не удалось сформировать отчeт: %s", exc)
        errors.append({"stage": "report", "message": str(exc)})
        return {
            "generated_at": datetime.now().isoformat(timespec="minutes"),
            "model": get_model(),
            "candidate": candidate,
            "checks": None,
            "risks": None,
            "errors": errors,
        }
