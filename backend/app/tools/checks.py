"""Детерминированные (без LLM) проверки анкеты кандидата.

Здесь ищутся объективные противоречия: несогласованные даты, флаги
документов, невозможный возраст начала карьеры, пересечения периодов
обучения и т.п. Смысловые противоречия, требующие рассуждения, ищет
LLM-агент (``app/agents/contradiction_agent.py``).
"""

from __future__ import annotations

import re
from datetime import date, timedelta
from typing import Any

from app.schema.schemas import CandidateProfile
from app.tools.utils import (
    employment_gaps,
    experience_periods,
    last_employment_end,
    months_between,
)

SEVERITY_LABELS = {
    "high": "Критично",
    "medium": "Средне",
    "low": "Незначительно",
}

_BUSINESS_PATTERNS = (
    r"\bип\b",
    r"индивидуальн\w* предпринимател",
    r"учредител",
    r"владел",
    r"собственник",
    r"самозанят",
    r"предпринимател",
    r"\bfounder\b",
    r"\bowner\b",
    r"self[- ]employed",
)

GRACE_PERIOD = timedelta(days=90)  # срок на замену после 20-летия / 45-летия


def make_item(
    severity: str,
    code: str,
    title: str,
    description: str,
    fields: list[str] | None = None,
    source: str = "rule",
) -> dict[str, Any]:
    """Собирает одну находку проверки в едином формате."""
    return {
        "severity": severity,
        "code": code,
        "title": title,
        "description": description,
        "fields": fields or [],
        "source": source,
    }


def _check_identity(candidate: CandidateProfile) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []

    if len(candidate.name_was_changed) > 1:
        items.append(
            make_item(
                "low",
                "multiple_names",
                "Несколько раз изменяла имя",
                "Следует уточнить причины неоднократного измненеия имени.",
                ["nameWasChanged"],
            )
        )

    if not candidate.citizen:
        items.append(
            make_item(
                "medium",
                "none_citizen",
                "Не указано гражданство",
                "Неизестно имеет ли кандидат гражданство России. "
                "Приём на работу иностранных граждан имеет свои особенности",
                ["citizen"],
            )
        )

    if candidate.additional_citizenship:
        items.append(
            make_item(
                "medium",
                "additional_citizenship",
                "Указано дополнительное гражданство",
                "Наличие иностранного гражданства может создавать угрозу безпасности.",
                ["additionalCitizenship"],
            )
        )

    if not candidate.inn or not candidate.snils:
        items.append(
            make_item(
                "high",
                "none_inn_snils",
                "ИНН/СНИЛС указан некорректно или отсутствует",
                "Трудоустройство без ИНН/СНИЛС невозможно.",
                ["inn", "snils"],
            )
        )

    if not candidate.department:
        items.append(
            make_item(
                "low",
                "department_missing",
                "Не указано подразделение",
                "Поле department пустое — неясно, в какое подразделение "
                "рассматривается кандидат поэтому соответствие опыта "
                "должности невозможно оценить корректно.",
                ["department"],
            )
        )

    if candidate.age < 16:
        items.append(
            make_item(
                "high",
                "age_too_low",
                "Невозможный возраст кандидата",
                f"По дате рождения кандидату {candidate.age} лет. Трудоустройство "
                "в таком возрасте невозможно.",
                ["birthday"],
            )
        )

    elif candidate.age < 18:
        items.append(
            make_item(
                "medium",
                "candidate_minor",
                "Кандидат несовершеннолетний",
                f"По дате рождения кандидату {candidate.age} лет. Требуется проверка "
                "правовых ограничений на трудоустройство.",
                ["birthday"],
            )
        )

    return items


def _check_passport(candidate: CandidateProfile, today: date) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []

    if (
        candidate.passport_serial and not candidate.passport_serial.isdigit()
    ) or not candidate.passport_number.isdigit():
        items.append(
            make_item(
                "low",
                "passport_incomplete",
                "Паспортные данные заполнены некорректно",
                "Серия и номер паспорта гражданина России должны состоять из цифр.",
                ["passportSerial", "passportNumber"],
            )
        )

    if candidate.passport_issue_date > today:
        items.append(
            make_item(
                "high",
                "passport_issue_date_future",
                "Дата выдачи паспорта в будущем",
                f"passportIssueDate={candidate.passport_issue_date.isoformat()} позже текущей даты.",
                ["passportIssueDate"],
            )
        )

    if candidate.passport_issue_date < _add_years(candidate.birthday, 14):
        items.append(
            make_item(
                "high",
                "passport_issue_date_future",
                "Дата выдачи слишком ранняя",
                "Паспорт не может быть выдан раньше 14 лет — проверьте данные.",
                ["passportIssueDate"],
            )
        )
    if today <= _get_expiry_date(candidate.passport_issue_date, candidate.birthday):
        items.append(
            make_item(
                "high",
                "passport_issued_too_early",
                "Паспорт возможно прсрочен.",
                "На сегодняшний день паспорт может быть просрочен и подлежит замене.",
                ["passportIssueDate", "birthday"],
            )
        )

    return items


def _check_education(candidate: CandidateProfile, today: date) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    if not candidate.education:
        items.append(
            make_item(
                "low",
                "education_missing",
                "Образование не указано",
                "Раздел образование пуст. "
                "Возможно кандидат имеет только школьное образование",
                ["education"],
            )
        )
        return items

    if len(candidate.education) > 1:
        items.append(
            make_item(
                "low",
                "education_overskills",
                "Более двух учебных заведений",
                "Кандидат окончил более двух учебных заведений. "
                "Возможно его больше привлекает учеба или если специльности сильно отличаеются  "
                "не знает, чем хочет заниматься.",
                ["education"],
            )
        )

    return items


def _check_experience(candidate: CandidateProfile, today: date) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    if not candidate.experience:
        items.append(
            make_item(
                "medium",
                "experience_missing",
                "Опыт работы не указан",
                "Раздел experience пуст — соответствие опыта должности оценить нельзя.",
                ["experience"],
            )
        )
        return items

    for index, item in enumerate(candidate.experience):
        prefix = f"experience[{index}]"
        if not item.position:
            items.append(
                make_item(
                    "low",
                    f"experience_{index}_position_missing",
                    "Не указана должность",
                    f"В записи {prefix} пустое поле position — нельзя оценить "
                    "соответствие опыта целевой должности.",
                    [f"{prefix}.position"],
                )
            )

        if item.begin_date > today:
            items.append(
                make_item(
                    "high",
                    f"experience_{index}_begin_future",
                    "Работа начинается в будущем",
                    f"В записи {prefix} beginDate={item.begin_date.isoformat()} "
                    "позже текущей даты.",
                    [f"{prefix}.beginDate"],
                )
            )

        if item.end_date is not None and item.end_date < item.begin_date:
            items.append(
                make_item(
                    "high",
                    f"experience_{index}_dates_reversed",
                    "Даты периода работы противоречат друг другу",
                    f"В записи {prefix} дата окончания "
                    f"({item.end_date.isoformat()}) раньше даты начала "
                    f"({item.begin_date.isoformat()}).",
                    [f"{prefix}.beginDate", f"{prefix}.endDate"],
                )
            )

        if item.end_date and not item.possibility_contact_employer:
            items.append(
                make_item(
                    "high",
                    f"experience_{index}_possibility_contact_employer",
                    "Кандидат против получения рекомендаций",
                    "Не смотря на окончание работы в организации "
                    "кандидат против получения рекомендаций от работодателя",
                    ["possibility_contact_employer"],
                )
            )

        if item.end_date and not item.reason:
            items.append(
                make_item(
                    "low",
                    f"experience_{index}_reason",
                    "Не указана причина увольнения",
                    "Не смотря на окончание работы в организации "
                    "не указана причина увольнения",
                    ["reason"],
                )
            )

    if not candidate.has_job and not candidate.no_job_reason:
        items.append(
            make_item(
                "low",
                "no_job_reason_missing",
                "Не указана причина отсутствия работы",
                "hasJob=false, но поле noJobReason пустое — причина "
                "отсутствия текущего места работы не раскрыта.",
                ["hasJob", "noJobReason"],
            )
        )

    start = min([item.begin_date for item in candidate.experience])
    if start < candidate.birthday.replace(year=candidate.birthday.year + 16):
        items.append(
            make_item(
                "high",
                "early_career",
                "Стаж не соответствует возрасту",
                "Кандидат начал работать в возрасте моложе 16 лет.",
                ["experience", "birthday"],
            )
        )

    return items


def _check_employment_history(
    candidate: CandidateProfile, today: date
) -> list[dict[str, Any]]:
    """Проверяет короткие периоды, перерывы, причины увольнения и бизнес."""
    items: list[dict[str, Any]] = []
    periods = experience_periods(candidate.experience, today)

    short_periods = [item for item in periods if item["months"] < 6]
    if short_periods:
        severity = "high" if len(short_periods) >= 3 else "medium"
        details = "; ".join(
            f"{item['name'] or 'организация не указана'} "
            f"({item['position'] or 'должность не указана'}) — "
            f"{_format_months(item['months'])}"
            for item in short_periods
        )
        items.append(
            make_item(
                severity,
                "short_tenure",
                "Короткие периоды работы",
                f"Найдено мест работы короче 6 месяцев: "
                f"{len(short_periods)}. {details}. Требуется уточнить причины "
                "увольнения и характер работы (стажировка, проект, сезонная "
                "занятость).",
                ["experience"],
            )
        )

    gaps = [
        gap
        for gap in employment_gaps(candidate.experience, today)
        if gap["months"] >= 6
        and not _gap_explained_by_education(candidate, gap["begin"], gap["end"])
    ]
    if gaps:
        severity = "high" if any(gap["months"] >= 12 for gap in gaps) else "medium"
        details = "; ".join(
            f"{gap['begin'].isoformat()}–{gap['end'].isoformat()} "
            f"({_format_months(gap['months'])})"
            for gap in gaps
        )
        items.append(
            make_item(
                severity,
                "employment_gap",
                "Длительные перерывы в работе",
                f"Найдено перерывов более 6 месяцев: {len(gaps)}. {details}. "
                "Перерывы не объяснены обучением по данным анкеты.",
                ["experience", "education"],
            )
        )

    if not candidate.has_job:
        last_end = last_employment_end(candidate.experience, today)
        if last_end is not None and last_end < today:
            months = months_between(last_end, today)
            if months >= 6 and not _gap_explained_by_education(
                candidate, last_end, today
            ):
                items.append(
                    make_item(
                        "high" if months >= 12 else "medium",
                        "employment_gap_after_last_job",
                        "Длительный перерыв после последнего места работы",
                        f"После окончания последнего места работы "
                        f"({last_end.isoformat()}) прошло "
                        f"{_format_months(months)}, при этом hasJob=false.",
                        ["experience", "hasJob", "noJobReason"],
                    )
                )

    completed = [
        (index, item)
        for index, item in enumerate(candidate.experience)
        if not item.current_job
    ]
    missing_reasons = [
        (index, item) for index, item in completed if not item.reason.strip()
    ]
    if missing_reasons:
        severity = "medium" if len(missing_reasons) >= 2 else "low"
        details = "; ".join(
            f"experience[{index}] — {item.name or 'организация не указана'}"
            for index, item in missing_reasons
        )
        items.append(
            make_item(
                severity,
                "dismissal_reason_missing",
                "Не указаны причины увольнения",
                f"Причина увольнения не заполнена для завершённых мест "
                f"работы: {details}.",
                [f"experience[{index}].reason" for index, _ in missing_reasons],
            )
        )

    reasons = [
        " ".join(item.reason.lower().split())
        for _, item in completed
        if item.reason.strip()
    ]
    repeated = sorted({reason for reason in reasons if reasons.count(reason) >= 2})
    if repeated:
        items.append(
            make_item(
                "low",
                "dismissal_reason_repeated",
                "Причины увольнения повторяются",
                "Одинаковая причина увольнения указана для нескольких мест "
                f"работы: {', '.join(repeated)}. Требуется уточнение реальных "
                "причин ухода.",
                ["experience"],
            )
        )

    business_positions = [
        (index, item)
        for index, item in enumerate(candidate.experience)
        if _is_business_text(item.position) or _is_business_text(item.name)
    ]
    if business_positions:
        evidence = "; ".join(
            f"experience[{index}] — {item.position or item.name}"
            for index, item in business_positions
        )
        if candidate.organizations:
            evidence += "; организации кандидата: " + "; ".join(
                item.organization or "название не указано"
                for item in candidate.organizations
            )
        items.append(
            make_item(
                "medium",
                "own_business",
                "Признаки собственного бизнеса",
                f"В опыте найдены признаки собственного бизнеса: {evidence}. "
                "Требуется проверить конфликт интересов и совместительство.",
                ["experience", "organizations"],
            )
        )

    experience_names = {
        " ".join(item.name.lower().split())
        for item in candidate.experience
        if item.name
    }
    unmatched_organizations = [
        item
        for item in candidate.organizations
        if item.organization
        and " ".join(item.organization.lower().split()) not in experience_names
    ]
    if unmatched_organizations:
        items.append(
            make_item(
                "low",
                "organization_not_in_experience",
                "Организации не отражены в опыте работы",
                "В разделе organizations указаны организации, которых нет "
                "среди мест работы: "
                + "; ".join(item.organization for item in unmatched_organizations)
                + ". Требуется уточнить роль кандидата в этих организациях.",
                ["organizations", "experience"],
            )
        )

    return items


def _add_years(d: date, years: int) -> date:
    """Добавляет годы к дате, корректно обрабатывая 29 февраля."""
    try:
        return d.replace(year=d.year + years)
    except ValueError:  # 29 февраля в невисокосном году
        return d.replace(year=d.year + years, month=2, day=28)


def _get_expiry_date(issue_date: date, birth_date: date) -> date:
    """
    Дата, до которой паспорт действителен (включительно),
    с учётом 90 дней на замену после 20 и 45 лет.
    """
    d20 = _add_years(birth_date, 20)
    d45 = _add_years(birth_date, 45)

    if issue_date >= d45:
        return date.max  # бессрочный
    if issue_date >= d20:
        return d45 + GRACE_PERIOD
    return d20 + GRACE_PERIOD


def _is_business_text(value: str) -> bool:
    """Ищет в тексте признаки собственного бизнеса или самозанятости."""
    lowered = (value or "").lower()
    return any(re.search(pattern, lowered) for pattern in _BUSINESS_PATTERNS)


def _gap_explained_by_education(
    candidate: CandidateProfile, begin: date, end: date
) -> bool:
    """Считает перерыв объяснённым, если он целиком попадает в годы обучения."""
    for item in candidate.education:
        if item.begin_year is None or item.end_year is None:
            continue
        if begin.year >= item.begin_year and end.year <= item.end_year:
            return True
    return False


def _format_months(months: int) -> str:
    """Короткое человекочитаемое представление длительности в месяцах."""
    if months < 12:
        return f"{months} мес."
    years, rest = divmod(months, 12)
    if rest:
        return f"{years} г. {rest} мес."
    return f"{years} г."


def run_rule_checks(candidate: CandidateProfile, today: date) -> list[dict[str, Any]]:
    """Выполняет все детерминированные проверки анкеты."""
    items: list[dict[str, Any]] = []
    items.extend(_check_identity(candidate))
    items.extend(_check_passport(candidate, today))
    items.extend(_check_education(candidate, today))
    items.extend(_check_experience(candidate, today))
    items.extend(_check_employment_history(candidate, today))
    return items
