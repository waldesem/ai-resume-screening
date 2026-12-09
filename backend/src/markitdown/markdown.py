"""Convert Json to Markdown."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel


def pydantic_to_described_dict(obj: Any, skip_empty: bool = True) -> Any:
    """Превращает Pydantic-модель в словарь/список, где ключи — это description полей."""
    if isinstance(obj, BaseModel):
        result = {}
        for field_name, field_info in type(obj).model_fields.items():
            value = getattr(obj, field_name)
            converted = pydantic_to_described_dict(value, skip_empty=skip_empty)

            if skip_empty and converted in (None, "", [], {}):
                continue

            # Берём description из Field, а если его нет — имя самого поля
            label = field_info.description or field_name
            result[label] = converted
        return result

    if isinstance(obj, list):
        items = [
            pydantic_to_described_dict(item, skip_empty=skip_empty) for item in obj
        ]
        return [i for i in items if not (skip_empty and i in (None, "", [], {}))]

    if isinstance(obj, bool):
        return "Да" if obj else "Нет"

    return obj


def to_markdown_from_pydantic(obj: BaseModel, level: int = 2) -> str:
    """Генерирует Markdown напрямую из description полей Pydantic-модели."""
    data = pydantic_to_described_dict(obj, skip_empty=True)
    lines: list[str] = []

    def _render(node: Any, current_level: int):
        if isinstance(node, dict):
            for key, val in node.items():
                if isinstance(val, list):
                    lines.append(f"\n{'#' * min(current_level, 4)} {key}")
                    _render(val, current_level + 1)
                elif isinstance(val, dict):
                    _render(val, current_level)
                else:
                    lines.append(
                        f"**{key}:** {val}"
                        if current_level == 2
                        else f"- **{key}:** {val}"
                    )

        elif isinstance(node, list):
            for idx, item in enumerate(node, 1):
                if isinstance(item, dict):
                    lines.append(f"\n**Запись #{idx}**")
                    _render(item, current_level)
                else:
                    lines.append(f"- {item}")

    _render(data, level)
    return "\n".join(lines).strip()
