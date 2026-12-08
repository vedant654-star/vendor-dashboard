import os
import sys
from pathlib import Path

os.environ['DATABASE_URL'] = 'sqlite+pysqlite:///:memory:'
os.environ['JWT_SECRET_KEY'] = 'test-secret-key-that-is-at-least-32-characters-long'
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import pytest
from fastapi.testclient import TestClient

from app.database import SessionLocal
from app.main import app
from app.models import User
from sqlalchemy import delete


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        with SessionLocal() as db:
            db.execute(delete(User))
            db.commit()
        yield test_client
        with SessionLocal() as db:
            db.execute(delete(User))
            db.commit()
