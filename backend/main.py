
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from backend.chatbot import get_ai_response
from backend.auth import register_user, login_user
from backend.database import create_tables

app = FastAPI(title="BOOKMIND AI")

create_tables()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    conversation_id: str
    message: str


class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


@app.get("/")
def home():
    return {"message": "BOOKMIND AI Backend is Running!"}


@app.post("/signup")
def signup(request: SignupRequest):
    if len(request.password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Password must contain at least 8 characters."
        )

    result = register_user(
        request.name,
        request.email,
        request.password
    )

    if not result["success"]:
        raise HTTPException(status_code=409, detail=result["message"])

    return result


@app.post("/login")
def login(request: LoginRequest):
    result = login_user(request.email, request.password)

    if not result["success"]:
        raise HTTPException(status_code=401, detail=result["message"])

    return result


@app.post("/chat")
def chat(request: ChatRequest):
    try:
        answer = get_ai_response(
            request.conversation_id,
            request.message
        )
        return {"response": answer}

    except Exception as error:
        print("Chat error:", error)
        raise HTTPException(
            status_code=503,
            detail="BOOKMIND AI is temporarily unavailable. Please try again."
        )
