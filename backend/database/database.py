import sqlite3
# from database.model import metadata
from datetime import datetime

upload_date = datetime.now().strftime("%Y-%m-%d")


def create_connection():
    connection = sqlite3.connect("knowloadge.db" , check_same_thread=False)
    return connection


def create_table():
 connection = create_connection()
 cursor = connection.cursor()
 cursor.execute("""
 CREATE TABLE IF NOT EXISTS metadata (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 filename TEXT NOT NULL,
 upload_date DEFAULT CURRENT_TIMESTAMP  
 )
 """)
 connection.commit()
 connection.close()
create_table()



async def create_metadata(filename: str) -> int:
    connection = create_connection()
    cursor = connection.cursor()
    cursor.execute("INSERT INTO metadata (filename, upload_date) VALUES (?, ?)", (filename, upload_date))
    connection.commit()
    doc_id = cursor.lastrowid
    connection.close()
    return doc_id

async def get_all_metadata():
    connection = create_connection()
    cursor = connection.cursor()
    cursor.execute("SELECT id, filename, upload_date FROM metadata ORDER BY id DESC")
    rows = cursor.fetchall()
    connection.close()
    return [{"id": r[0], "filename": r[1], "upload_date": r[2]} for r in rows]

async def delete_metadata(doc_id: int):
    connection = create_connection()
    cursor = connection.cursor()
    cursor.execute("DELETE FROM metadata WHERE id = ?", (doc_id,))
    connection.commit()
    connection.close()