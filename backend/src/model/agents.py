"""Агентский модуль для проверки анкеты кандидата."""

from __future__ import annotations

from datetime import datetime
from typing import Any

from src.markitdown.markdown import to_markdown_from_pydantic
from src.model.client import DEFAULT_LLM, chat_json
from src.model.prompts import CHECK_CONTRADICTION, RISK_EVALUATION
from src.schema.schemas import (
    CheckAnalysis,
    PersonData,
    Profile,
    RiskAnalysis,
    ScreenReport,
)


async def analyze_contradictions(candidate_md: str) -> CheckAnalysis:
    """Агент по поиску противоречий в профиле кандидата."""
    prompt = CHECK_CONTRADICTION.format(candidate_md=candidate_md)
    content = await chat_json(prompt, "checks")
    return CheckAnalysis.model_validate_json(content)


async def evaluate_risks(candidate_md: str, checks_md: str) -> RiskAnalysis:
    """Агент по оценке рисков кандидата."""
    prompt: str = RISK_EVALUATION.format(
        candidate_md=candidate_md,
        checks_md=checks_md,
    )
    content = await chat_json(prompt, "risks")
    return RiskAnalysis.model_validate_json(content)


async def screen_candidate(data: dict[str, Any]) -> dict[str, Any]:
    """Оркестратор проверки анкеты."""
    candidate = Profile.model_validate(data, by_alias=True, extra="allow")
    candidate_md = to_markdown_from_pydantic(candidate)

    checks = await analyze_contradictions(candidate_md)
    checks_md = to_markdown_from_pydantic(checks)

    risks = await evaluate_risks(candidate_md, checks_md)

    screening_report = ScreenReport(
        generated_at=datetime.now(),
        model=DEFAULT_LLM,
        candidate=PersonData(
            fullname=candidate.full_name,
            position=candidate.position_name,
            department=candidate.department or None,
        ),
        checks=checks,
        risks=risks,
    )
    return screening_report.model_dump()
