import asyncio
import os

from src import create_app

app = asyncio.run(create_app())


def start() -> None:
    app.run(
        host=os.getenv("HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", "5000")),
        debug=os.getenv("DEBUG", "0").lower() in {"1", "true", "yes"},
    )


if __name__ == "__main__":
    start()
