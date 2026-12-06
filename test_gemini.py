
import os
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

# Get Gemini API key
api_key = os.getenv("GEMINI_API_KEY")

# Check API key
if not api_key:
    print("Gemini API key not found!")
else:
    # Connect to Gemini
    client = genai.Client(api_key=api_key)

    # Send message to AI
    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents="Hello! Introduce yourself as BOOKMIND AI."
    )

    # Display response
    print(response.text)
