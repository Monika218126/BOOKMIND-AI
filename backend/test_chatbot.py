
from chatbot import get_ai_response

conversation_id = "test_001"

while True:

    user_message = input("\nYou: ")

    if user_message.lower() == "exit":
        break

    try:
        answer = get_ai_response(
            conversation_id,
            user_message
        )

        print("\nBOOKMIND AI:", answer)

    except Exception as error:
        print("\nError:", error)
