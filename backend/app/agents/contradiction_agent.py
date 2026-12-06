"""LLM-агент поиска смысловых противоречий в анкете кандидата."""

from __future__ import annotations

import json
from datetime import date
from typing import Any

from pydantic import ValidationError

from app.model.client import chat_json
from app.model.prompts import CONTRADICTION_ANALYSIS
from app.schema.schemas import CandidateProfile, ContradictionRequest
from app.tools.utils import describe_candidate


async def analyze_contradictions(
    candidate: CandidateProfile,
    rule_findings: list[dict[str, Any]] | None = None,
    today: date | None = None,
) -> dict[str, Any]:
    """Ищет смысловые противоречия, которые не ловятся формальными правилами."""
    today = today or date.today()
    findings = rule_findings or []

    prompt = CONTRADICTION_ANALYSIS.format(
        rule_findings=json.dumps(findings, ensure_ascii=False, indent=2)
        if findings
        else "[]",
        candidate_summary=describe_candidate(candidate, today),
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

    raws = await chat_json(prompt)
    try:
        items: list[dict[str, Any]] = []
        data = ContradictionRequest.model_validate_json(raws.strip())
        data_items = data.contradictions or []
        if isinstance(data_items, list):
            for index, di in enumerate(data_items):
                item = di.model_dump()
                code = str(item.get("code") or f"finding_{index}").strip()
                if not code.startswith("llm_"):
                    item["code"] = f"llm_{code}"
                item["source"] = ("llm",)
                if item is not None:
                    items.append(item)
        return {
            "items": items,
            "summary": data.summary or "",
        }

    except ValidationError:
        return {
            "items": [],
            "summary": "",
        }
