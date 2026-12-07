"""Оркестратор проверки анкеты: правила + LLM-противоречия + соответствие."""

from __future__ import annotations

import logging
from datetime import datetime
from typing import Any

from pydantic import ValidationError

from app.agents.contradiction_agent import analyze_contradictions
from app.agents.fitting_agent import default_fit, evaluate_fit
from app.model.client import LLMError, get_model
from app.schema.schemas import CandidateProfile, ContradictionRequest

logger = logging.getLogger(__name__)

_SEVERITY_RANK = {"high": 0, "medium": 1, "low": 2}

_VERDICT_TEXT = {
    "low": "опыт и профиль соответствуют целевой должности",
    "medium": "опыт соответствует должности частично",
    "high": "опыт не соответствует целевой должности",
    "unknown": "соответствие должности не оценено",
}


def _severity_counts(llm_result: ContradictionRequest) -> dict[str, int]:
    counts = {"high": 0, "medium": 0, "low": 0}
    for item in llm_result.contradictions:
        severity = item.severity
        if severity in counts:
            counts[severity] += 1
    return counts


def _build_recommendation(fit: dict[str, Any], counts: dict[str, int]) -> str:
    risk = fit.get("risk", "unknown")
    parts = [f"Решение по рискам: {_VERDICT_TEXT.get(risk, risk)}."]

    if counts["high"]:
        parts.append(
            f"Найдено критичных противоречий: {counts['high']}. "
            "Анкету нельзя использовать без ручной проверки и уточнений "
            "у кандидата."
        )
    elif counts["medium"]:
        parts.append(
            f"Найдено противоречий средней важности: {counts['medium']}. "
            "Рекомендуется уточнить данные у кандидата перед решением."
        )
    else:
        parts.append("Критичных внутренних противоречий не выявлено.")

    if risk == "high":
        parts.append("Кандидата не рекомендуется рассматривать на эту должность.")
    elif risk == "low" and not counts["high"]:
        parts.append("Кандидата рекомендуется передать нанимающему менеджеру.")
    elif risk == "medium":
        parts.append(
            "Кандидата можно рассмотреть при условии закрытия отмеченных пробелов."
        )

    return " ".join(parts)


def _candidate_facts(candidate: CandidateProfile) -> dict[str, Any]:
    dates = [exp.begin_date for exp in candidate.experience]
    career_start = min(dates, default=None)
    return {
        "full_name": candidate.full_name,
        "position_name": candidate.position_name,
        "department": candidate.department,
        "age": candidate.age,
        "career_start": career_start.isoformat() if career_start else None,
        "total_seniority": round(
            sum([exp.seniority for exp in candidate.experience]), 1
        ),
        "education_count": len(candidate.education),
        "experience_count": len(candidate.experience),
    }


async def screen_candidate(candidate: CandidateProfile) -> dict[str, Any]:
    """Полный цикл проверки анкеты и формирования отчёта."""
    llm_result: ContradictionRequest | None = None
    counts: dict[str, int] = {"high": 0, "medium": 0, "low": 0}
    errors: list[dict[str, str]] = []

    try:
        llm_result = await analyze_contradictions(candidate)
        counts = _severity_counts(llm_result)
    except (LLMError, ValidationError) as exc:
        logger.warning("Не удалось проанализировать противоречия: %s", exc)
        errors.append({"stage": "contradictions", "message": str(exc)})

    try:
        fit = await evaluate_fit(candidate, llm_result)
    except LLMError as exc:
        logger.warning("Не удалось оценить соответствие должности: %s", exc)
        errors.append({"stage": "fit", "message": str(exc)})
        fit = default_fit()

    contradictions: dict[str, Any] = {
        "counts": counts,
        "items": (
            [item.model_dump() for item in llm_result.contradictions]
            if llm_result
            else []
        ),
        "summary": llm_result.summary if llm_result else "",
    }

    return {
        "generated_at": datetime.now().isoformat(timespec="minutes"),
        "model": get_model(),
        "candidate": _candidate_facts(candidate),
        "contradictions": contradictions,
        "fit": fit,
        "recommendation": _build_recommendation(fit, counts),
        "analysis_errors": errors,
    }
