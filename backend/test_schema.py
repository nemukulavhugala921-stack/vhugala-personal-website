
from pydantic import ValidationError

from app.schemas import ContactMessage


def test_valid_message():
    message = ContactMessage(
        name="Vhugala Nemukula",
        email="test@example.com",
        subject="Portfolio enquiry",
        message="I would like to discuss a potential opportunity.",
    )

    assert message.name == "Vhugala Nemukula"
    assert message.email == "test@example.com"

    print("PASS: Valid message accepted")


def test_invalid_email():
    try:
        ContactMessage(
            name="Vhugala",
            email="not-an-email",
            subject="Portfolio enquiry",
            message="I would like to discuss an opportunity.",
        )
    except ValidationError:
        print("PASS: Invalid email rejected")
        return

    raise AssertionError("Invalid email was accepted")


if __name__ == "__main__":
    test_valid_message()
    test_invalid_email()
