import sqlite3

def get_user_data(username):
    # DANGER: SQL Injection vulnerability via string formatting
    query = "SELECT * FROM users WHERE username = '%s'" % username
    
    # DANGER: Hardcoded Secret
    db_password = "super_secret_password_123"
    
    connection = sqlite3.connect("users.db")
    cursor = connection.cursor()
    cursor.execute(query)
    return cursor.fetchone()