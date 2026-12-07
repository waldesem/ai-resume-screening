"""LLM-агент оценки соответствия опыта кандидата целевой должности."""

from __future__ import annotations

import json
from datetime import date
from typing import Any

from pydantic import ValidationError

from app.model.client import chat_json
from app.model.prompts import FIT_EVALUATION
from app.schema.schemas import CandidateProfile, VerdictRequest

_DEFAULT_FIT: dict[str, Any] = {
    "verdict": "unknown",
    "score": None,
    "summary": "Оценка соответствия должности недоступна.",
    "strengths": [],
    "gaps": [],
    "matched_requirements": [],
    "unmatched_requirements": [],
    "relevant_experience_years": None,
    "required_experience_years": None,
    "confidence": "low",
}


async def evaluate_fit(candidate: CandidateProfile, today: date) -> dict[str, Any]:
    """Оценивает соответствие профиля кандидата должности через LLM."""
    prompt = FIT_EVALUATION.format(
        candidate_json=candidate.model_dump_json(by_alias=True),
        candidate_schema=json.dumps(
            CandidateProfile.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
        verdict_schema=json.dumps(
            VerdictRequest.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
    )

    raw = await chat_json(prompt)
    try:
        return VerdictRequest.model_validate_json(raw.strip()).model_dump()
    except ValidationError:
        return _DEFAULT_FIT


def default_fit() -> dict[str, Any]:
    """Заготовка результата, если LLM-оценка не удалась."""
    return _DEFAULT_FIT
