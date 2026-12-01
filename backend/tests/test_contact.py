
from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_valid_contact_submission():
    response = client.post(
        "/contact",
        json={
            "name": "Vhugala Nemukula",
            "email": "test@example.com",
            "subject": "Portfolio enquiry",
            "message": "I would like to discuss a potential opportunity.",
        },
    )

    assert response.status_code == 200
    assert response.json()["status"] == "validated"
    assert "data" not in response.json()


def test_invalid_email_rejected():
    response = client.post(
        "/contact",
        json={
            "name": "Vhugala Nemukula",
            "email": "not-an-email",
            "subject": "Portfolio enquiry",
            "message": "I would like to discuss an opportunity.",
        },
    )

    assert response.status_code == 422


def test_missing_name_rejected():
    response = client.post(
        "/contact",
        json={
            "email": "test@example.com",
            "subject": "Portfolio enquiry",
            "message": "I would like to discuss an opportunity.",
        },
    )

    assert response.status_code == 422


def test_message_too_long_rejected():
    response = client.post(
        "/contact",
        json={
            "name": "Vhugala Nemukula",
            "email": "test@example.com",
            "subject": "Portfolio enquiry",
            "message": "A" * 3001,
        },
    )

    assert response.status_code == 422
