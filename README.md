# AI Resume Screening

Сервис проверки анкеты кандидата. На вход принимается **анкета в формате JSON**
(схема заказчика), на выходе формируется структурированный отчёт:

1. **Внутренние противоречия** — несогласованные даты, возраст и стаж,
   флаги документов, пересечения периодов обучения, несоответствие заявленной
   должности содержанию опыта.
2. **Кадровые риски** — кадровые, репутационные и деловые риски найма кандидата
   на должность в указанном подразделении.
3. **Итоговая рекомендация** — вывод о наличии кадровых, репутационных,
   деловых или иных рискх найма кандидата на работу.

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

