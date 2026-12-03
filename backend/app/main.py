
import logging

from fastapi import FastAPI, HTTPException, Request, status
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from app.email_service import send_contact_email
from app.schemas import ContactMessage
from fastapi.middleware.cors import CORSMiddleware

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Identify clients by their IP address.
limiter = Limiter(key_func=get_remote_address)

app = FastAPI(
    title="Vhugala Portfolio API",
    description="Backend API for the Vhugala personal portfolio.",
    version="1.0.0",
)

# Allow local development and the deployed portfolio to access this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://vhugala-personal-website.vercel.app",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


# Register rate limiting with FastAPI.
app.state.limiter = limiter
app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler,
)


@app.get("/")
async def root():
    return {
        "message": "Welcome to the Vhugala Portfolio API",
        "status": "running",
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
    }


@app.post("/contact", status_code=status.HTTP_202_ACCEPTED)
@limiter.limit("5/minute")
async def submit_contact(request: Request, message: ContactMessage):

    # Silently reject submissions caught by the honeypot.
    if message.website:
        return {
            "status": "success",
            "message": "Your message has been sent successfully.",
        }
    try:
        await send_contact_email(message)

        logger.info("Contact email successfully submitted.")

        return {
            "status": "success",
            "message": "Your message has been sent successfully.",
        }

    except Exception:
        logger.exception("Contact email delivery failed.")

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to send your message right now. Please try again later.",
        )
