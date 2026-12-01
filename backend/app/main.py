
from fastapi import FastAPI

from app.schemas import ContactMessage

app = FastAPI(
    title="Vhugala Portfolio API",
    description="Backend API for the Vhugala personal portfolio.",
    version="1.0.0",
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



@app.post("/contact")
async def submit_contact(message: ContactMessage):
    return {
        "status": "validated",
        "message": "Contact message passed validation.",
    }

