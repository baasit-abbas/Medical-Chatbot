import mysql.connector

def get_db():
    conn = mysql.connector.connect(
        host = 'localhost',
        user = 'root',
        password = 'Basit229$',
        database = 'chats_db'
    )
    return conn , conn.cursor(buffered=True)