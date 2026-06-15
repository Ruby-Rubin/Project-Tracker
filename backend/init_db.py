import sqlite3

conn = sqlite3.connect("projects.db")

cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    technology TEXT,
    status TEXT,
    github_link TEXT,
    notes TEXT
)
""")

conn.commit()
conn.close()

print("Database initialized successfully!")