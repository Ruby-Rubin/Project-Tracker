from flask import Flask, request
from flask_cors import CORS
from database import get_projects, create_project, delete_project, update_project

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return {
        "message": "Mini Project Tracker API Running"
    }

@app.route("/projects", methods=["GET"])
def fetch_projects():
    return {
        "projects": get_projects()
    }

@app.route("/projects", methods=["POST"])
def add_project():

    data = request.get_json()

    create_project(
        data["name"],
        data["technology"],
        data["status"],
        data["github_link"],
        data["notes"]
    )

    return {
        "message": "Project added successfully"
    }, 201

@app.route("/projects/<int:project_id>", methods=["DELETE"])
def remove_project(project_id):

    delete_project(project_id)

    return {
        "message": "Project deleted successfully"
    }

@app.route("/projects/<int:project_id>", methods=["PUT"])
def edit_project(project_id):

    data = request.get_json()

    update_project(
    project_id,
    data["name"],
    data["technology"],
    data["status"],
    data["github_link"],
    data["notes"]
)

    return {
        "message": "Project updated successfully"
    }, 200

if __name__ == "__main__":
    app.run(debug=True)
    