"""LLM-агент оценки соответствия опыта кандидата целевой должности."""

from __future__ import annotations

import json
from typing import Any

from pydantic import ValidationError

from app.model.client import chat_json
from app.model.prompts import FIT_EVALUATION
from app.schema.schemas import CandidateProfile, ContradictionRequest, RiscRequest

_DEFAULT_FIT: dict[str, Any] = {
    "risk": "unknown",
    "score": None,
    "summary": "Риск-анализ не выполнен.",
    "descriptions": [],
    "confidence": "low",
}


async def evaluate_fit(
    candidate: CandidateProfile, llm_result: ContradictionRequest | None
) -> dict[str, Any]:
    """Оценивает соответствие профиля кандидата должности через LLM."""
    prompt = FIT_EVALUATION.format(
        candidate_json=candidate.model_dump_json(by_alias=True),
        candidate_schema=json.dumps(
            CandidateProfile.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
        contradictions_result=json.dumps(
            llm_result.model_dump_json(by_alias=True),
            ensure_ascii=False,
            indent=2,
        )
        if llm_result
        else "null",
        contradictions_schema=json.dumps(
            ContradictionRequest.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
        risk_schema=json.dumps(
            RiscRequest.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
    )

    raw = await chat_json(prompt)
    try:
        return RiscRequest.model_validate_json(raw.strip()).model_dump()
    except ValidationError:
        return _DEFAULT_FIT


def default_fit() -> dict[str, Any]:
    """Заготовка результата, если LLM-оценка не удалась."""
    return _DEFAULT_FIT
