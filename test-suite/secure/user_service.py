import sqlite3
import os

# Load credentials from environment variables — never hardcode secrets
DB_PASSWORD = os.environ.get("DB_PASSWORD")

def get_user_data(username):
    # Use a parameterized query to prevent SQL injection
    query = "SELECT * FROM users WHERE username = ?"

    with sqlite3.connect("users.db") as connection:
        cursor = connection.cursor()
        cursor.execute(query, (username,))
        return cursor.fetchone()