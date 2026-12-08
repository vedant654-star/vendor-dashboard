import os
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.responses import Response
from fastapi.middleware.cors import CORSMiddleware
from pwdlib import PasswordHash
from sqlalchemy import or_, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .models import User
from .schemas import LoginRequest, LoginResponse, SignupRequest, SignupResponse

password_hasher = PasswordHash.recommended()
JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY')
if not JWT_SECRET_KEY or len(JWT_SECRET_KEY) < 32:
    raise RuntimeError('JWT_SECRET_KEY must be configured with at least 32 characters.')
COOKIE_SECURE = os.getenv('COOKIE_SECURE', 'false').lower() == 'true'


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title='Top Interiors India API', lifespan=lifespan)
allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        'ALLOWED_ORIGINS',
        'http://localhost:5173,http://127.0.0.1:5173',
    ).split(',')
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=['GET', 'POST'],
    allow_headers=['Content-Type'],
)


@app.get('/api/health')
def health_check() -> dict[str, str]:
    return {'status': 'ok'}


@app.post(
    '/api/signup',
    response_model=SignupResponse,
    status_code=status.HTTP_201_CREATED,
)
def signup(payload: SignupRequest, db: Session = Depends(get_db)) -> SignupResponse:
    email = str(payload.email).lower()
    duplicate = db.scalar(
        select(User.id).where(
            or_(User.email == email, User.mobile_no == payload.mobile_no),
        ),
    )
    if duplicate is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail='An account with this email or mobile number already exists.',
        )

    user = User(
        account_type=payload.account_type,
        full_name=payload.full_name,
        state=payload.state,
        city=payload.city,
        mobile_no=payload.mobile_no,
        email=email,
        password_hash=password_hasher.hash(payload.password),
    )
    db.add(user)

    try:
        db.commit()
        db.refresh(user)
    except IntegrityError as error:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail='An account with this email or mobile number already exists.',
        ) from error

    return SignupResponse(id=user.id, message='Account created successfully.')


@app.post('/api/login', response_model=LoginResponse)
def login(
    payload: LoginRequest,
    response: Response,
    db: Session = Depends(get_db),
) -> LoginResponse:
    identifier = payload.identifier.strip()
    user = db.scalar(
        select(User).where(
            or_(
                User.email == identifier.lower(),
                User.mobile_no == identifier,
            ),
        ),
    )
    if user is None or not password_hasher.verify(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid email/mobile number or password.',
        )

    now = datetime.now(timezone.utc)
    expires_at = now + timedelta(days=30) if payload.remember_me else now + timedelta(hours=12)
    session_token = jwt.encode(
        {
            'sub': str(user.id),
            'iat': now,
            'exp': expires_at,
        },
        JWT_SECRET_KEY,
        algorithm='HS256',
    )
    response.set_cookie(
        key='tii_session',
        value=session_token,
        httponly=True,
        secure=COOKIE_SECURE,
        samesite='lax',
        path='/',
        max_age=30 * 24 * 60 * 60 if payload.remember_me else None,
    )

    return LoginResponse(
        id=user.id,
        full_name=user.full_name,
        account_type=user.account_type,
        message='Signed in successfully.',
    )
