"""SQLite database wiring.

The plan pinned SQLite explicitly — no Postgres driver, no fallback. The file
lives next to the backend (`maintenance.db`) unless DATABASE_URL is set at
deploy time.
"""

from __future__ import annotations

import os

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./maintenance.db")

# check_same_thread=False is required for SQLite when the same connection is
# reused across FastAPI's threadpool workers.
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {},
)

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


class Base(DeclarativeBase):
    """Base class for ORM models."""


def get_db():
    """FastAPI dependency: yields a session and closes it afterwards."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
