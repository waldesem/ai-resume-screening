# AI Resume Screening

Сервис проверки анкеты кандидата. На вход принимается **анкета в формате JSON**
(схема заказчика), на выходе формируется структурированный отчёт:

1. **Внутренние противоречия** — несогласованные даты, возраст и стаж,
   флаги документов, пересечения периодов обучения, несоответствие заявленной
   должности содержанию опыта.
2. **Кадровые риски** — насколько карьерный трек, опыт и
   образование кандидата отвечают целевой должности и подразделению из анкеты.
3. **Итоговая рекомендация** — можно ли передавать кандидата нанимающему
   менеджеру или требуется ручная проверка.

---

## 🚀 Запуск

### Требования

- Python 3.14+
- [uv](https://docs.astral.sh/uv/)
- [Node.js](https://nodejs.org/) 22+ и [Bun](https://bun.sh/)
- [Ollama](https://ollama.com)

### 1. Загрузка и запуск модели

```bash
ollama run hf.co/Qwen/Qwen3-4B-GGUF:Q4_K_M
ollama serve
```

### 2. Клонируем репозиторий

```bash
git clone https://github.com/waldesem/ai-resume-screening.git
cd ai-resume-screening
```

### 3. Установка Python-зависимостей

```bash
cd backend
uv sync
source .venv/bin/activate # .venv/bin/Activate.ps1
```

### 4. Запуск backend

```bash
uv run main.py 
```

Backend доступен на **<http://localhost:5000>**.

### 5. Запуск фронтенда в режиме разработки

Через Bun:

```bash
cd frontend
bun install
bun run dev
```

### 6. Production-сборка

```bash
cd frontend
bun run build
hypercorn main:app --reload --bind 0.0.0.0:8080
```

---

## 📁 Структура проекта

```bash
backend/
└── src/
    ├── __init__.py             # сервер Quart
    ├── agents/
    │   ├── check_agent.py      # смысловые противоречия (LLM)
    │   ├── risk_agent.py       # оценка рисков (LLM)
    │   └── screen_agent.py     # оркестратор отчёта
    ├── model/
    │   ├── client.py           # обёртка Ollama
    │   └── prompts.py          # промпты
    ├── schema/
    │   └── schemas.py          # Pydantic-модели анкеты
    └── static/                 # файлы фронтенда после `bun run build`

frontend/
├── src/
│   ├── components/             # компоненты Vue
│   ├── schemas/                # схемы данных
│   ├── api.ts                  # клиент HTTP API
│   ├── types.ts                # типы данных
│   ├── App.vue                 # главная страница
│   └── main.ts                 # точка входа
├── index.html
├── package.json
├── public/
│   └── favicon.svg
├── tsconfig.json
└── vite.config.ts

```
