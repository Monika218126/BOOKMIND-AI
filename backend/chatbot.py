
import os
from dotenv import load_dotenv
from google import genai

# Load API key
load_dotenv()

# Connect to Gemini
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

# BOOKMIND AI personality
SYSTEM_PROMPT = """
You are BOOKMIND AI, an intelligent all-purpose AI assistant.

You can help users with:
- Education and general knowledge
- Programming and technology
- Science and mathematics
- Career guidance and interviews
- Business and creativity
- Writing and problem-solving

Instructions:
1. Answer questions clearly and accurately.
2. Explain difficult concepts in simple language.
3. Give examples whenever useful.
4. Remember the previous conversation.
5. Be friendly, helpful and professional.
6. Do not restrict yourself to books or literature.
"""

# Store conversations
conversations = {}

# Maximum number of previous messages
MAX_MESSAGES = 10


def get_ai_response(conversation_id, user_message):

    # Create new conversation if needed
    if conversation_id not in conversations:
        conversations[conversation_id] = []

    # Get conversation history
    history = conversations[conversation_id]

    # Add user's message
    history.append({
        "role": "user",
        "parts": [{"text": user_message}]
    })

    # Keep only the latest messages
    recent_history = history[-MAX_MESSAGES:]

    try:

        # Generate AI response
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=recent_history,
            config={
                "system_instruction": SYSTEM_PROMPT
            }
        )

        # Get AI answer
        ai_message = response.text

        if not ai_message:
            raise ValueError("Empty response from AI")

        # Store AI response
        history.append({
            "role": "model",
            "parts": [{"text": ai_message}]
        })

        return ai_message

    except Exception:

        # Remove unanswered user message
        history.pop()

        raise
