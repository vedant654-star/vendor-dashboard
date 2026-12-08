from pwdlib import PasswordHash

from app.database import SessionLocal
from app.models import User


def create_test_user():
    user = User(
        account_type='Vendor/Supplier',
        full_name='Asha Patel',
        state='Gujarat',
        city='Ahmedabad',
        mobile_no='9876543210',
        email='asha@example.com',
        password_hash=PasswordHash.recommended().hash('safe-password-123'),
    )
    with SessionLocal() as db:
        db.add(user)
        db.commit()
        db.refresh(user)
        return user.id


def test_login_by_email_sets_http_only_remember_cookie(client):
    create_test_user()

    response = client.post(
        '/api/login',
        json={
            'identifier': 'ASHA@example.com',
            'password': 'safe-password-123',
            'remember_me': True,
        },
    )

    assert response.status_code == 200
    assert response.json()['full_name'] == 'Asha Patel'
    assert 'password' not in response.json()
    set_cookie = response.headers['set-cookie'].lower()
    assert 'httponly' in set_cookie
    assert 'max-age=2592000' in set_cookie
    assert 'tii_session' in client.cookies


def test_login_by_mobile_number(client):
    create_test_user()

    response = client.post(
        '/api/login',
        json={
            'identifier': '9876543210',
            'password': 'safe-password-123',
        },
    )

    assert response.status_code == 200
    assert response.json()['message'] == 'Signed in successfully.'


def test_login_rejects_incorrect_password(client):
    create_test_user()

    response = client.post(
        '/api/login',
        json={
            'identifier': 'asha@example.com',
            'password': 'incorrect-password',
        },
    )

    assert response.status_code == 401
