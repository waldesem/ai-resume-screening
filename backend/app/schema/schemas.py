"""Pydantic-модели анкеты кандидата и запроса на проверку."""

from __future__ import annotations

from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, computed_field


class _BaseModel(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="allow")


class PrevNameEntry(_BaseModel):
    """Запись об  изменении имени."""

    surname: str | None = Field(
        default="", alias="lastNameBeforeChange", description="Предыущая фамилия"
    )
    firstname: str | None = Field(
        default="", alias="firstNameBeforeChange", description="Предыдущее имя"
    )
    patronymic: str | None = Field(
        default=None, alias="midNameBeforeChange", description="Предыдущее отчество"
    )
    changed: str | None = Field(default="", description="Год изменения")
    reason: str | None = Field(default="", description="Причина изменения")


class EducationEntry(_BaseModel):
    """Запись об образовании."""

    education_type: str = Field(alias="educationType", description="Тип образования")
    institution_name: str = Field(
        alias="institutionName", description="Название учебного заведения"
    )
    begin_year: int | None = Field(
        default=None, alias="beginYear", description="Год начала"
    )
    end_year: int | None = Field(
        default=None, alias="endYear", description="Год окончания"
    )
    specialty: str = Field(default="", description="Специальность")


class ExperienceEntry(_BaseModel):
    """Запись об опыте работы."""

    begin_date: date = Field(alias="beginDate", description="Дата начала работы")
    end_date: date | None = Field(
        default=None, alias="endDate", description="Дата окончания работы"
    )
    current_job: bool = Field(
        default=False, alias="currentJob", description="Текущая работа"
    )
    name: str = Field(description="Название организации")
    address: str | None = Field(default="", description="Адрес организации")
    activity_type: str | None = Field(
        default="", alias="activityType", description="Сфера деятельности"
    )
    position: str = Field(default="", description="Должность")
    possibility_contact_employer: bool = Field(
        default=True,
        alias="possibilityContactEmployer",
        description="Возможность контакта с работодателем",
    )
    reason: str = Field(
        default="", alias="fireReason", description="Причина увольнения"
    )

    @computed_field
    @property
    def seniority(self):
        """Стаж работы"""
        end = self.end_date if self.end_date else datetime.now().date()
        days = (end - self.begin_date).days
        return round(days / 365.25, 1)


class OrganizationEntry(_BaseModel):
    """Запись об организации, связанной с кандидатом."""

    view: str | None = Field(
        default="", alias="activity", description="Вид организации"
    )
    organization: str = Field(alias="name", description="Название организации")
    inn: str | None = Field(default="", description="ИНН организации")


class CandidateProfile(_BaseModel):
    """Анкета кандидата в том виде, в котором она приходит в JSON."""

    position_name: str = Field(alias="positionName", description="Название должности")
    department: str | None = Field(default="", description="Название подразделения")
    last_name: str = Field(alias="lastName", description="Фамилия")
    first_name: str = Field(alias="firstName", description="Имя")
    mid_name: str | None = Field(default="", alias="midName", description="Отчество")
    has_name_changed: bool = Field(
        default=False, alias="hasNameChanged", description="Изменение имени"
    )
    birthday: date = Field(description="Дата рождения")
    birthplace: str | None = Field(default="", description="Место рождения")
    citizen: str | None = Field(default="", description="Гражданство")
    has_additional_citizenship: bool = Field(
        default=False,
        alias="hasAdditionalCitizenship",
        description="Дополнительное гражданство",
    )
    additional_citizenship: str | None = Field(
        default="",
        alias="additionalCitizenship",
        description="Дополнительное гражданство",
    )
    marital_status: str | None = Field(
        default="", alias="maritalStatus", description="Семейное положение"
    )
    reg_address: str | None = Field(
        default="", alias="regAddress", description="Адрес регистрации"
    )
    valid_address: str | None = Field(
        default="", alias="validAddress", description="Адрес проживания"
    )
    contact_phone: str | None = Field(
        default="", alias="contactPhone", description="Телефон"
    )
    email: str | None = Field(default="", description="Email")
    inn: str | None = Field(default="", description="ИНН")
    snils: str | None = Field(default="", description="СНИЛС")
    passport_serial: str | None = Field(
        default="", alias="passportSerial", description="Серия паспорта"
    )
    passport_number: str = Field(alias="passportNumber", description="Номер паспорта")
    passport_issue_date: date = Field(
        alias="passportIssueDate", description="Дата выдачи паспорта"
    )
    passport_issued_by: str | None = Field(
        default="", alias="passportIssuedBy", description="Кем выдан паспорт"
    )
    education: list[EducationEntry] = Field(
        default_factory=list, description="Образование"
    )
    has_job: bool = Field(default=False, alias="hasJob", description="Есть опыт работы")
    no_job_reason: str | None = Field(
        default="", alias="noJobReason", description="Причина отсутствия опыта работы"
    )
    experience: list[ExperienceEntry] = Field(
        default_factory=list, description="Опыт работы"
    )
    name_was_changed: list[PrevNameEntry] = Field(
        default_factory=list,
        alias="nameWasChanged",
        description="История изменения имени",
    )
    organizations: list[OrganizationEntry] = Field(
        default_factory=list, description="Участие в коммерческих организациях"
    )

    @computed_field
    @property
    def full_name(self) -> str:
        parts = [self.last_name, self.first_name, self.mid_name]
        return " ".join(part for part in parts if part).strip().title()

    @computed_field
    @property
    def age(self) -> int:
        return int((datetime.now().date() - self.birthday).days / 365.25)


class ScreeningRequest(_BaseModel):
    """Тело запроса на проверку анкеты."""

    candidate: CandidateProfile


class Contradiction(_BaseModel):
    """Противоречие."""

    severity: Literal["high", "medium", "low"]
    code: str = Field(description="Код противоречия")
    title: str = Field(description="Название противоречия")
    description: str = Field(description="Описание противоречия")
    fields: list[str] = Field(
        default_factory=list, description="Поля, на которых есть противоречие"
    )


class ContradictionRequest(_BaseModel):
    """Тело ответа на проверку анкеты."""

    contradictions: list[Contradiction] = Field(description="Противоречия")
    summary: str = Field(
        description="Краткое описание результата проверки в 2–4 предложениях"
    )


class VerdictRequest(_BaseModel):
    """Тело ответа на проверку анкеты."""

    verdict: Literal["suitable", "partially_suitable", "not_suitable"]
    score: int | float = Field(default=0)
    summary: str = Field(
        description="Краткое описание результата проверки в 2–4 предложениях"
    )
    strengths: list[str] = Field(default_factory=list, description="Сильные стороны")
    gaps: list[str] = Field(default_factory=list, description="Пробелы")
    matched_requirements: list[str] = Field(
        default_factory=list, description="Требование, которое подтверждено опытом"
    )
    unmatched_requirements: list[str] = Field(
        default_factory=list, description="Требование, которое не подтверждено опытом"
    )
    relevant_experience_years: int | float | None = Field(
        default=None, description="Количество лет опыта, которое является релевантным"
    )
    required_experience_years: int | float | None = Field(
        default=None, description="Количество лет опыта, которое является обязательным"
    )
    confidence: Literal["high", "medium", "low"]
