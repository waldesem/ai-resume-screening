# AI Resume Screening

Сервис проверки анкеты кандидата. На вход принимается **анкета в формате JSON**
(схема заказчика), на выходе формируется структурированный отчёт:

1. **Внутренние противоречия анкеты** — несогласованные даты, возраст и стаж,
   флаги документов, пересечения периодов обучения, несоответствие заявленной
   должности содержанию опыта.
2. **Соответствие опыта целевой должности** — насколько карьерный трек, опыт и
   образование кандидата отвечают целевой должности и подразделению из анкеты.
3. **Итоговая рекомендация** — можно ли передавать кандидата нанимающему
   менеджеру или требуется ручная проверка.

---

## 🏗️ Архитектура

```bash
Vue 3 + Vite (:5173 в dev, :5000 после сборки)
        │  POST JSON { candidate }
        ▼
Quart backend (:5000)
        ├── contradiction_agent            → смысловые противоречия (LLM)
        └── fit_agent                      → соответствие должности (LLM)
                │
                ▼
        Ollama (локальная LLM :11434)
```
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
uv run start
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
uv run hypercorn app:app
```

---

## ⚙️ Конфигурация

### Backend

Переменные задаются в `backend/.env` (шаблон — `backend/.env.example`).

| Переменная     | Назначение                                         | По умолчанию                                  |
| -------------- | -------------------------------------------------- | --------------------------------------------- |
| `LLM`          | модель Ollama                                      | `hf.co/Qwen/Qwen3-8B-GGUF:Q4_K_M`             |
| `PORT`         | порт сервера                                       | `5000`                                        |
| `HOST`         | хост сервера                                       | `0.0.0.0`                                     |
| `DEBUG`        | режим отладки                                      | `False`                                       |

### Frontend

Переменные задаются в `frontend/.env` (шаблон — `frontend/.env.example`).

| Переменная           | Назначение                                             | По умолчанию            |
| -------------------- | ------------------------------------------------------ | ----------------------- |
| `VITE_API_BASE_URL`  | прямой адрес backend; пусто — same-origin / Vite proxy | пусто                   |
| `VITE_BACKEND_PROXY` | куда Vite проксирует `/screening` и `/health`          | `http://localhost:5000` |

---

## 📁 Структура проекта

```bash
backend/
└── app/
    ├── __init__.py                 # сервер Quart
    ├── agents/
    │   ├── contradiction_agent.py  # смысловые противоречия (LLM)
    │   ├── fitting_agent.py        # соответствие должности (LLM)
    │   └── screening_agent.py      # оркестратор отчёта
    ├── model/
    │   ├── client.py               # обёртка Ollama
    │   └── prompts.py              # промпты
    ├── schema/
    │   └── schemas.py              # Pydantic-модели анкеты
    └── static/                     # файлы фронтенда после `bun run build`

frontend/
├── src/
│   ├── components/                 # компоненты Vue
│   ├── utils/
│   │   └── index.ts                # вспомогательные функции
│   ├── api.ts                      # клиент HTTP API
│   ├── types.ts
│   ├── App.vue
│   └── main.ts
├── index.html
├── package.json
├── public/
│   └── favicon.svg                 # локальная иконка вкладки
├── tsconfig.json
└── vite.config.ts

```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
