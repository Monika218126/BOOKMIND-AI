
// ==========================================
// BOOKMIND AI - FRONTEND JAVASCRIPT
// ==========================================


// ==========================================
// 1. CONVERSATION SETUP
// ==========================================

let conversationId = crypto.randomUUID();


// ==========================================
// 2. LOCAL CONVERSATION HISTORY
// ==========================================

let savedConversations = [];

try {
    savedConversations = JSON.parse(
        localStorage.getItem("bookmindConversations") || "[]"
    );

    if (!Array.isArray(savedConversations)) {
        savedConversations = [];
    }

} catch (error) {
    savedConversations = [];
}


function saveConversations() {

    localStorage.setItem(
        "bookmindConversations",
        JSON.stringify(savedConversations)
    );

}


function saveChatMessage(text, sender) {

    let conversation = savedConversations.find(
        item => item.id === conversationId
    );

    if (!conversation) {

        conversation = {
            id: conversationId,
            title: "New conversation",
            messages: [],
            updatedAt: Date.now()
        };

        savedConversations.unshift(conversation);

    }

    if (sender === "user" && conversation.messages.length === 0) {

        conversation.title = text.slice(0, 32);

    }

    conversation.messages.push({
        text: text,
        sender: sender
    });

    conversation.updatedAt = Date.now();

    saveConversations();

    renderConversationList();

}


// ==========================================
// 3. DISPLAY SAVED CONVERSATIONS
// ==========================================

function renderConversationList() {

    const list = document.getElementById("conversationList");

    if (!list) return;

    list.innerHTML = "";

    savedConversations.forEach(conversation => {

        const button = document.createElement("button");

        button.className = "conversation-item";

        if (conversation.id === conversationId) {
            button.classList.add("active");
        }

        const icon = document.createElement("span");

        icon.className = "conversation-icon";
        icon.textContent = "◈";

        const title = document.createElement("span");

        title.className = "conversation-title";
        title.textContent = conversation.title || "New conversation";

        button.appendChild(icon);
        button.appendChild(title);

        button.addEventListener("click", function() {

            loadConversation(conversation.id);

        });

        list.appendChild(button);

    });

}


// ==========================================
// 4. LOAD PREVIOUS CONVERSATION
// ==========================================

function loadConversation(id) {

    const conversation = savedConversations.find(
        item => item.id === id
    );

    if (!conversation) return;

    conversationId = id;

    messages.innerHTML = "";

    welcome.style.display = "none";

    messages.style.display = "flex";

    (conversation.messages || []).forEach(item => {

        displayMessage(item.text, item.sender);

    });

    renderConversationList();

}


// ==========================================
// 5. HTML ELEMENTS
// ==========================================

const userInput = document.getElementById("userInput");

const messages = document.getElementById("messages");

const welcome = document.getElementById("welcome");

const sendButton = document.getElementById("sendButton");


// ==========================================
// 6. DISPLAY CHAT MESSAGES
// ==========================================

function displayMessage(text, sender) {

    const message = document.createElement("div");

    message.classList.add("message");

    if (sender === "user") {

        message.classList.add("user-message");

    } else {

        message.classList.add("ai-message");

    }

    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

    return message;

}


// ==========================================
// 7. SEND MESSAGE TO GEMINI AI
// ==========================================

async function sendMessage() {

    const message = userInput.value.trim();

    if (!message) return;

    // Hide welcome screen
    welcome.style.display = "none";

    messages.style.display = "flex";

    // Display user message
    displayMessage(message, "user");

    saveChatMessage(message, "user");

    // Clear input
    userInput.value = "";

    // Disable send button
    sendButton.disabled = true;

    sendButton.textContent = "Thinking...";

    // Show AI loading message
    const loadingMessage = displayMessage(
        "BOOKMIND AI is thinking...",
        "ai"
    );

    try {

        // Connect to existing FastAPI backend
        const response = await fetch(
            "http://127.0.0.1:8000/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    conversation_id: conversationId,
                    message: message
                })
            }
        );

        // Handle server errors
        if (!response.ok) {

            throw new Error(
                "AI server is unavailable. Please try again."
            );

        }

        const data = await response.json();

        if (!data.response) {

            throw new Error("No response received from AI.");

        }

        // Display AI response
        loadingMessage.textContent = data.response;

        saveChatMessage(data.response, "ai");

    } catch (error) {

        loadingMessage.textContent =
            "Sorry! " + error.message;

    } finally {

        // Enable send button again
        sendButton.disabled = false;

        sendButton.textContent = "Send ↑";

        userInput.focus();

    }

}


// ==========================================
// 8. SUGGESTION BUTTONS
// ==========================================

function sendSuggestion(text) {

    userInput.value = text;

    sendMessage();

}


// ==========================================
// 9. START NEW CONVERSATION
// ==========================================

function newChat() {

    conversationId = crypto.randomUUID();

    messages.innerHTML = "";

    messages.style.display = "none";

    welcome.style.display = "flex";

    userInput.value = "";

    renderConversationList();

    userInput.focus();

}


// ==========================================
// 10. ENTER KEY TO SEND MESSAGE
// ==========================================

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        sendMessage();

    }

});


// ==========================================
// 11. ANTIQUE BOOK INTRO TO LOGIN SCREEN
// ==========================================

function enterBookmind() {

    document.getElementById("introScreen").style.display = "none";

    document.getElementById("authScreen").style.display = "flex";

}


// ==========================================
// 12. LOGIN AND SIGNUP MODE
// ==========================================

let authMode = "login";


function showAuth(mode) {

    authMode = mode;

    const signup = mode === "signup";

    document.getElementById("loginTab")
        .classList.toggle("active", !signup);

    document.getElementById("signupTab")
        .classList.toggle("active", signup);

    document.getElementById("nameLabel").style.display =
        signup ? "block" : "none";

    document.getElementById("authName").style.display =
        signup ? "block" : "none";

    document.getElementById("authName").required = signup;

    document.querySelector(".auth-submit").textContent =
        signup
            ? "Create My Account →"
            : "Enter the Library →";

    document.getElementById("authMessage").textContent = "";

}


// ==========================================
// 13. CONTINUE AS GUEST
// ==========================================

function continueAsGuest() {

    localStorage.setItem("bookmindGuest", "true");

    document.getElementById("authScreen").style.display = "none";

    document.getElementById("mainApp").style.display = "flex";

    newChat();

}


// ==========================================
// 14. AUTHENTICATION FORM
// ==========================================

document.getElementById("authForm").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const name = document.getElementById("authName").value.trim();

        const email = document.getElementById("authEmail").value.trim();

        const password = document.getElementById("authPassword").value;

        const message = document.getElementById("authMessage");

        const submitButton = document.querySelector(".auth-submit");

        // Existing backend endpoints
        const endpoint =
            authMode === "signup" ? "/signup" : "/login";

        const requestData =
            authMode === "signup"
                ? { name, email, password }
                : { email, password };

        submitButton.disabled = true;

        submitButton.textContent = "Please wait...";

        message.textContent = "";

        try {

            // Connect to existing FastAPI authentication
            const response = await fetch(
                "http://127.0.0.1:8000" + endpoint,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(requestData)
                }
            );

            const result = await response.json();

            if (!response.ok) {

                throw new Error(
                    result.detail || "Something went wrong."
                );

            }

            // Successful signup
            if (authMode === "signup") {

                showAuth("login");

                message.textContent =
                    "Account created! Please log in.";

                message.style.color = "#d9b56d";

                document.getElementById("authEmail").value = email;

                document.getElementById("authPassword").value = "";

            }

            // Successful login
            else {

                const userName =
                    result.user?.name || name || email;

                message.textContent =
                    "Welcome, " + userName + "!";

                message.style.color = "#d9b56d";

                document.getElementById("authScreen").style.display =
                    "none";

                document.getElementById("mainApp").style.display =
                    "flex";

                newChat();

            }

        } catch (error) {

            message.textContent = error.message;

            message.style.color = "#ff7777";

        } finally {

            submitButton.disabled = false;

            submitButton.textContent =
                authMode === "signup"
                    ? "Create My Account →"
                    : "Enter the Library →";

        }

    }
);


// ==========================================
// 15. INITIALIZE BOOKMIND AI
// ==========================================

// Show login mode initially
showAuth("login");

// Display saved conversations
renderConversationList();


// ==========================================
// END OF BOOKMIND AI JAVASCRIPT
// ==========================================
