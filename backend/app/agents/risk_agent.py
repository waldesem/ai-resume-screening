"""LLM-агент оценки соответствия опыта кандидата целевой должности."""

from __future__ import annotations

from app.model.client import chat_json
from app.model.prompts import FIT_EVALUATION
from app.schema.schemas import CandidateProfile, ContradictionRequest, RiscRequest


async def evaluate_fit(
    candidate: CandidateProfile, llm_result: ContradictionRequest | None
) -> RiscRequest:
    """Оценивает соответствие профиля кандидата должности через LLM."""
    prompt: str = FIT_EVALUATION.format(
        candidate_md=candidate.model_dump_json(by_alias=True),
        contradictions_md=(
            llm_result.model_dump_json(by_alias=True, indent=2)
            if llm_result
            else "null"
        ),
    )
    raw = await chat_json(prompt)
    return RiscRequest.model_validate_json(raw.strip())
