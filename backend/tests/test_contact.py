
from fastapi.testclient import TestClient

from app.main import app, limiter

client = TestClient(app)


def test_contact_rate_limit():
    limiter.reset()

    payload = {
        "name": "Portfolio Test",
        "email": "test@example.com",
        "subject": "Rate limit test",
        "message": "Testing the contact endpoint rate limiter.",
    }

    # Send five requests. Mock email delivery to avoid real emails.
    from unittest.mock import AsyncMock, patch

    with patch(
        "app.main.send_contact_email",
        new_callable=AsyncMock,
    ) as mock_send:

        for _ in range(5):
            response = client.post("/contact", json=payload)
            assert response.status_code == 202

        # The sixth request should be rejected.
        response = client.post("/contact", json=payload)

        assert response.status_code == 429
        assert mock_send.await_count == 5

    limiter.reset()

def test_honeypot_rejects_spam():
    from unittest.mock import AsyncMock, patch

    limiter.reset()

    payload = {
        "name": "Spam Bot",
        "email": "spam@example.com",
        "subject": "Automated spam",
        "message": "This is an automated spam submission.",
        "website": "https://spam.example.com",
    }

    with patch(
        "app.main.send_contact_email",
        new_callable=AsyncMock,
    ) as mock_send:
        response = client.post("/contact", json=payload)

        assert response.status_code == 202
        assert response.json()["status"] == "success"
        mock_send.assert_not_awaited()

    limiter.reset()


def test_cors_allows_local_frontend():
    response = client.options(
        "/contact",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == (
        "http://localhost:5173"
    )
    assert "POST" in response.headers["access-control-allow-methods"]
