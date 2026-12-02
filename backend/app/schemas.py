
from pydantic import BaseModel, EmailStr, Field, ConfigDict


class ContactMessage(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(
        min_length=2,
        max_length=80,
        description="The sender's full name",
    )

    email: EmailStr

    subject: str = Field(
        min_length=3,
        max_length=120,
    )

    message: str = Field(
        min_length=10,
        max_length=3000,
    )

    website: str = Field(
        default="",
        max_length=200,
        description="Hidden honeypot field used for spam detection",
    )
