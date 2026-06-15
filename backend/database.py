import os
import sqlite3

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DB_NAME = os.path.join(BASE_DIR, "projects.db")

def get_connection():
    return sqlite3.connect(DB_NAME)

def create_project(name, technology, status, github_link, notes):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO projects
        (name, technology, status, github_link, notes)
        VALUES (?, ?, ?, ?, ?)
    """, (name, technology, status, github_link, notes))

    conn.commit()
    conn.close()

def get_projects():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM projects")

    projects = cursor.fetchall()

    conn.close()

    return projects

def update_project(
    project_id,
    name,
    technology,
    status,
    github_link,
    notes
):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE projects

        SET
            name = ?,
            technology = ?,
            status = ?,
            github_link = ?,
            notes = ?

        WHERE id = ?

    """,
    (
        name,
        technology,
        status,
        github_link,
        notes,
        project_id
    ))

    conn.commit()
    conn.close()
    
def delete_project(project_id):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        DELETE FROM projects
        WHERE id = ?
    """, (project_id,))

    conn.commit()
    conn.close()



