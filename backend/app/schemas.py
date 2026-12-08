from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator, model_validator


class SignupRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra='forbid')

    account_type: Literal['Vendor/Supplier', 'Architect/Designer', 'User']
    full_name: str = Field(min_length=2, max_length=120)
    state: str = Field(min_length=2, max_length=80)
    city: str = Field(min_length=2, max_length=80)
    mobile_no: str = Field(pattern=r'^[0-9]{10}$')
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    accept_terms: bool

    @field_validator('email', mode='before')
    @classmethod
    def normalize_email(cls, value: Any) -> Any:
        return value.strip().lower() if isinstance(value, str) else value

    @field_validator('full_name', 'state', 'city')
    @classmethod
    def require_nonempty_text(cls, value: str) -> str:
        if not value.strip():
            raise ValueError('This field is required.')
        return value

    @model_validator(mode='after')
    def terms_must_be_accepted(self) -> 'SignupRequest':
        if not self.accept_terms:
            raise ValueError('You must accept the Terms & Conditions and Privacy Policy.')
        return self


class SignupResponse(BaseModel):
    id: int
    message: str


class LoginRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra='forbid')

    identifier: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=1, max_length=128)
    remember_me: bool = False


class LoginResponse(BaseModel):
    id: int
    full_name: str
    account_type: str
    message: str
