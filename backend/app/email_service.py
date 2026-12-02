
import html
import os

import resend
from dotenv import load_dotenv

from app.schemas import ContactMessage


# Load environment variables from backend/.env
load_dotenv()


async def send_contact_email(message: ContactMessage) -> None:
    """
    Send a portfolio contact message to the portfolio owner's inbox.
    """

    api_key = os.getenv("RESEND_API_KEY")
    from_email = os.getenv("CONTACT_FROM_EMAIL")
    to_email = os.getenv("CONTACT_TO_EMAIL")

    # Fail safely if configuration is incomplete.
    if not api_key or not from_email or not to_email:
        raise RuntimeError("Email service is not properly configured.")

    resend.api_key = api_key

    # Escape user input before inserting it into HTML.
    safe_name = html.escape(message.name)
    safe_email = html.escape(str(message.email))
    safe_subject = html.escape(message.subject)
    safe_message = html.escape(message.message).replace("\n", "<br>")

    # Prevent unexpected line breaks in the email subject.
    clean_subject = " ".join(message.subject.split())

    email_params: resend.Emails.SendParams = {
        "from": from_email,
        "to": [to_email],
        "reply_to": str(message.email),
        "subject": f"Portfolio enquiry: {clean_subject}",
        "html": f"""
            <h2>New Portfolio Enquiry</h2>
            <p><strong>Name:</strong> {safe_name}</p>
            <p><strong>Email:</strong> {safe_email}</p>
            <p><strong>Subject:</strong> {safe_subject}</p>
            <hr>
            <p><strong>Message:</strong></p>
            <p>{safe_message}</p>
        """,
        "text": (
            f"New Portfolio Enquiry\n\n"
            f"Name: {message.name}\n"
            f"Email: {message.email}\n"
            f"Subject: {clean_subject}\n\n"
            f"Message:\n{message.message}"
        ),
    }

    await resend.Emails.send_async(email_params)
