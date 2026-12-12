import asyncio

from src import create_app

app = asyncio.run(create_app())


def start() -> None:
    app.run(host="127.0.0.1", port=5000, debug=True)


if __name__ == "__main__":
    start()
