from pwdlib import PasswordHash
from sqlalchemy import select

from app.database import SessionLocal
from app.models import User


def valid_signup_payload(**overrides):
    payload = {
        'account_type': 'Vendor/Supplier',
        'full_name': 'Asha Patel',
        'state': 'Gujarat',
        'city': 'Ahmedabad',
        'mobile_no': '9876543210',
        'email': 'asha@example.com',
        'password': 'safe-password-123',
        'accept_terms': True,
    }
    return {**payload, **overrides}


def test_signup_stores_only_hashed_password(client):
    response = client.post('/api/signup', json=valid_signup_payload())

    assert response.status_code == 201
    assert 'password' not in response.json()

    with SessionLocal() as db:
        user = db.scalar(select(User).where(User.email == 'asha@example.com'))

    assert user is not None
    assert user.password_hash != 'safe-password-123'
    assert PasswordHash.recommended().verify('safe-password-123', user.password_hash)


def test_signup_rejects_duplicate_email(client):
    created = client.post('/api/signup', json=valid_signup_payload())
    assert created.status_code == 201

    response = client.post(
        '/api/signup',
        json=valid_signup_payload(
            full_name='Another Vendor',
            mobile_no='9876543211',
        ),
    )

    assert response.status_code == 409


def test_signup_requires_terms_acceptance(client):
    response = client.post(
        '/api/signup',
        json=valid_signup_payload(accept_terms=False),
    )

    assert response.status_code == 422
