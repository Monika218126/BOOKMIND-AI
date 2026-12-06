
import sqlite3
from pwdlib import PasswordHash
from backend.database import get_connection

password_hash = PasswordHash.recommended()


def register_user(name, email, password):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        hashed_password = password_hash.hash(password)

        cursor.execute(
            """
            INSERT INTO users (name, email, password_hash)
            VALUES (?, ?, ?)
            """,
            (name, email.lower(), hashed_password)
        )

        connection.commit()
        return {"success": True, "message": "Account created successfully!"}

    except sqlite3.IntegrityError:
        return {"success": False, "message": "Email already registered."}

    finally:
        connection.close()


def login_user(email, password):
    connection = get_connection()
    cursor = connection.cursor()

    try:
        cursor.execute(
            "SELECT * FROM users WHERE email = ?",
            (email.lower(),)
        )

        user = cursor.fetchone()

        if user and password_hash.verify(password, user["password_hash"]):
            return {
                "success": True,
                "user": {
                    "id": user["id"],
                    "name": user["name"],
                    "email": user["email"]
                }
            }

        return {"success": False, "message": "Invalid email or password."}

    finally:
        connection.close()
