
# 📚 BOOKMIND AI
### Your Intelligent Conversational Companion

BOOKMIND AI is an AI-powered conversational application designed to provide intelligent, interactive, and context-aware conversations.

Inspired by the elegance of an antique library, BOOKMIND AI combines a classic literary atmosphere with modern Artificial Intelligence to create a unique chatbot experience.

---

## ✨ Features

- 🤖 **AI-Powered Chatbot** – Interact with an AI assistant using the Gemini API.
- 💬 **Multi-Turn Conversations** – Continue conversations while maintaining context.
- 🧠 **Context Awareness** – Use conversation history to generate relevant responses.
- 🔐 **User Authentication** – Signup and login functionality.
- 💾 **Conversation History** – Save and revisit previous conversations.
- 📖 **Antique-Inspired Interface** – Elegant book-themed user experience.
- ⚡ **Fast API Backend** – REST API developed using FastAPI.
- 🛡️ **Environment-Based API Security** – Store API credentials in environment variables.

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI
- REST API

### Artificial Intelligence
- Google Gemini API

### Database
- SQLite

### Development Tools
- Visual Studio Code
- Git
- GitHub
- PowerShell

---

## 🏗️ Project Structure

```text
BOOKMIND_AI/
│
├── backend/
│   ├── auth.py
│   ├── chatbot.py
│   ├── database.py
│   ├── main.py
│   └── test_chatbot.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env.example
├── .gitignore
├── test_gemini.py
└── README.md
```

---

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Monika218126/BOOKMIND-AI.git
```

### 2. Navigate to the Project

```bash
cd BOOKMIND-AI
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate the Environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

Install the Python packages required by the project.

```bash
pip install fastapi uvicorn python-dotenv google-genai sqlalchemy passlib[bcrypt] python-multipart
```

If your project has a `requirements.txt`, use:

```bash
pip install -r requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file in the project root.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

**Important:** Never upload your actual `.env` file or API key to GitHub.

### 7. Start the Backend

```powershell
python -m uvicorn backend.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs

### 8. Start the Frontend

Open another terminal and run:

```powershell
python -m http.server 5500 --directory frontend
```

Open the application:

http://127.0.0.1:5500

---

## 🔄 Application Workflow

1. Open BOOKMIND AI.
2. Enter through the antique book introduction.
3. Register or log in.
4. Access the chatbot interface.
5. Enter a question or message.
6. Receive an AI-generated response.
7. Continue the conversation with contextual interaction.
8. Access saved conversation history.

---

## 🔐 Security

- API keys are stored in environment variables.
- `.env` is excluded through `.gitignore`.
- `.env.example` provides a configuration template.
- Never commit private credentials to the repository.

---

## 🎯 Project Objective

The objective of BOOKMIND AI is to build an intelligent conversational system that integrates Large Language Model APIs with a user-friendly web application.

The project demonstrates practical implementation of API integration, backend development, frontend design, authentication, database operations, and conversational context management.

---

## 👩‍💻 Developer

**Monika M.**

B.Tech – Artificial Intelligence and Data Science

GitHub: https://github.com/Monika218126

---

⭐ If you find this project interesting, feel free to explore the repository!
