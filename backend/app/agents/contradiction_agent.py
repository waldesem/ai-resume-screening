"""LLM-агент поиска смысловых противоречий в анкете кандидата."""

from __future__ import annotations

import json

from app.model.client import chat_json
from app.model.prompts import CONTRADICTION_ANALYSIS
from app.schema.schemas import CandidateProfile, ContradictionRequest


async def analyze_contradictions(candidate: CandidateProfile) -> ContradictionRequest:
    """Ищет смысловые противоречия."""
    prompt = CONTRADICTION_ANALYSIS.format(
        candidate_json=candidate.model_dump_json(by_alias=True),
        candidate_schema=json.dumps(
            CandidateProfile.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
        contradictions_schema=json.dumps(
            ContradictionRequest.model_json_schema(),
            ensure_ascii=False,
            indent=2,
        ),
    )
    # Выполняем запрос к LLM
    raws = await chat_json(prompt)
    return ContradictionRequest.model_validate_json(raws.strip())
