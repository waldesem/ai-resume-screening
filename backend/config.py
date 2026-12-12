"""Quart configuration."""

from secrets import token_hex


class Config:
    DEBUG = False
    TESTING = False
    SECRET_KEY = "secret"


class Development(Config):
    DEBUG = True


class Production(Config):
    SECRET_KEY = token_hex(16)
    MAX_CONTENT_LENGTH = 1024 * 1024
