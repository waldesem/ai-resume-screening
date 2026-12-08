"""LLM-агент поиска смысловых противоречий в анкете кандидата."""

from __future__ import annotations

from app.model.client import chat_json
from app.model.prompts import CONTRADICTION_CHECK
from app.schema.schemas import CandidateProfile, ContradictionRequest


async def analyze_contradictions(candidate: CandidateProfile) -> ContradictionRequest:
    """Ищет смысловые противоречия."""
    prompt = CONTRADICTION_CHECK.format(
        candidate_md=candidate.model_dump_json(by_alias=True),
    )
    # Выполняем запрос к LLM
    raws = await chat_json(prompt)
    return ContradictionRequest.model_validate_json(raws.strip())
