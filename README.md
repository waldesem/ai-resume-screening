# AI Resume Screening (В РАЗРАБОТКЕ!)

Сервис проверки анкеты кандидата. На вход принимается **анкета в формате JSON**
(схема заказчика), на выходе формируется структурированный отчёт:

1. **Внутренние противоречия анкеты** — несогласованные даты, возраст и стаж,
   флаги документов, пересечения периодов обучения, несоответствие заявленной
   должности содержанию опыта.
2. **Соответствие опыта целевой должности** — насколько карьерный трек, опыт и
   образование кандидата отвечают целевой должности и подразделению из анкеты.
3. **Итоговая рекомендация** — можно ли передавать кандидата нанимающему
   менеджеру или требуется ручная проверка.

Проверка противоречий гибридная: объективные несоответствия ищутся
детерминированными правилами, смысловые — локальной LLM через
[Ollama](https://ollama.com).

---

## 🏗️ Архитектура

```bash
Vue 3 + Vite UI (:5173 в dev, :8000 после сборки)
        │  POST JSON { candidate }
        ▼
Quart backend (:8000)
        │
        ├── app/checks.py                  → формальные проверки (без LLM)
        ├── contradiction_agent            → смысловые противоречия (LLM)
        └── fit_agent                      → соответствие должности (LLM)
                │
                ▼
        Ollama (локальная LLM :11434)
```

Фронтенд — отдельное SPA на Vue 3 + TypeScript + Vite. В режиме разработки
Vite проксирует запросы `/screening` и `/health` на Quart. Собранное
приложение (`frontend/dist`) Quart автоматически раздаёт на `/`, поэтому для
production достаточно одного backend-процесса.

---

## 🚀 Запуск

### Требования

- Python 3.14+
- [uv](https://docs.astral.sh/uv/)
- [Node.js](https://nodejs.org/) 22+ и [Bun](https://bun.sh/)
- [Ollama](https://ollama.com)

### 1. Загрузка и запуск модели

```bash
ollama run hf.co/Qwen/Qwen3-8B-GGUF:Q4_K_M
ollama serve
```

### 2. Конируем репозиторий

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
uv run start
```

Backend доступен на **<http://localhost:8000>**.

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
```

После сборки Quart при следующем старте увидит `frontend/app/static` и начнёт
раздавать интерфейс на **<http://localhost:8000>**:

```bash
uv run hypercorn app:app
```

---

## 🔌 API

### `POST /screening/`

```bash
curl -X POST http://localhost:5000/screening/ \
  -H "Content-Type: application/json" \
  -d '{
    "candidate": { "...": "анкета по схеме" }
  }'
```
---

## 🧩 Что проверяют формальные правила

- обязательные поля (ФИО, должность, подразделение, дата рождения);
- возраст и правдоподобность дат (рождение, статус, паспорт, обучение, работа);
- корректность ИНН (10/12 цифр) и СНИЛС (11 цифр);
- формат e-mail и телефона;
- хронологию обучения: обратный порядок лет, будущие даты, слишком раннее
  начало, пересечение периодов;
- хронологию опыта: будущие даты начала, работу до 14 лет, стаж больше
  возможного для возраста.

Смысловые противоречия (несоответствие должности содержанию опыта, сферы
деятельности, уровня ответственности) ищет LLM-агент.

---

## ⚙️ Конфигурация

### Backend

| Переменная     | Назначение                                         | По умолчанию                                  |
| -------------- | -------------------------------------------------- | --------------------------------------------- |
| `LLM`          | модель Ollama                                      | `Qwen3-8B-GGUF:Q4_K_M.2`                      |
| `PORT`         | порт сервера                                       | `5000`                                        |
| `HOST`        | хост сервера                                       | `0.0.0.0`                                     |
| `DEBUG`        | режим отладки                                      | `False`                                       |

### Frontend

Переменные задаются в `frontend/.env` (шаблон — `frontend/.env.example`).

| Переменная           | Назначение                                             | По умолчанию            |
| -------------------- | ------------------------------------------------------ | ----------------------- |
| `VITE_API_BASE_URL`  | прямой адрес backend; пусто — same-origin / Vite proxy | пусто                   |
| `VITE_BACKEND_PROXY` | куда Vite проксирует `/screening` и `/health`          | `http://localhost:8000` |

---

## 📁 Структура проекта

```bash
backend/
└── app/
    ├── __init__.py                 # сервер Quart
    ├── agents/
    │   ├── contradiction_agent.py  # смысловые противоречия (LLM)
    │   ├── fit_agent.py            # соответствие должности (LLM)
    │   └── screening_agent.py      # оркестратор отчёта
    ├── models/
    |   ├── llm.py                  # обёртка Ollama
    |   └── prompts.py              # промпты
    ├── schema/
    |   └── schemas.py              # Pydantic-модели анкеты
    ├── static/                     # файлы фронтенда после `bun run build`
    └── tools/
        ├── checks.py               # формальные проверки анкеты
        └── utils.py                # даты, стаж, сводка для LLM

frontend/
├── src/
│   ├── components/
│   │   ├── ScreeningForm.vue       # загрузка анкеты
│   │   ├── ReportView.vue          # отчёт целиком
│   │   ├── ContradictionsPanel.vue
│   │   └── FitPanel.vue
│   ├── utils/                      # парсинг JSON, формат, экспорт
│   ├── types.ts
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── public/
│   └── favicon.svg                 # локальная иконка вкладки
├── tsconfig.json
└── vite.config.ts

examples/
└── candidate.json                  # анкета
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
