import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";


function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [projects, setProjects] = useState([]);

  const [name, setName] = useState("");
  const [technology, setTechnology] = useState("");
  const [status, setStatus] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [notes, setNotes] = useState("");

  const [editingId, setEditingId] = useState(null);

  const fetchProjects = () => {

    axios
      .get("http://127.0.0.1:5000/projects")
      .then((response) => {
        setProjects(response.data.projects);
      })
      .catch((error) => {
        console.error(error);
      });

  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleEdit = (project) => {

    setEditingId(project[0]);

    setName(project[1]);
    setTechnology(project[2]);
    setStatus(project[3]);
    setGithubLink(project[4] || "");
    setNotes(project[5] || "");

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if (editingId === null) {

        await axios.post(
          "http://127.0.0.1:5000/projects",
          {
            name,
            technology,
            status,
            github_link: githubLink,
            notes
          }
        );

      } else {

        await axios.put(
          `http://127.0.0.1:5000/projects/${editingId}`,
          {
            name,
            technology,
            status,
            github_link: githubLink,
            notes
          }
        );

      }

      setName("");
      setTechnology("");
      setStatus("");
      setGithubLink("");
      setNotes("");
      setEditingId(null);

      fetchProjects();

    } catch (error) {
      console.error(error);
    }

  };

  const handleDelete = async (projectId) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmDelete) {
    return;
  }

  try {

    await axios.delete(
      `http://127.0.0.1:5000/projects/${projectId}`
    );

    fetchProjects();

  } catch (error) {
    console.error(error);
  }
};

  const filteredProjects = projects.filter((project) =>
  project[1].toLowerCase().includes(searchTerm.toLowerCase())
);

  return (

    <div className="container">

      <h1>Mini Project Tracker</h1>
      

      <form onSubmit={handleSubmit}>
        

        <input
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Technology"
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}
        />

        <input
          placeholder="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />

        <input
          placeholder="GitHub Link"
          value={githubLink}
          onChange={(e) => setGithubLink(e.target.value)}
        />

        <input
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className="button-container">
  <button className="submit-btn" type="submit">
    {editingId === null ? "➕ Add Project" : "💾 Update Project"}
  </button>
</div>

      </form>

      <br />
      <div className="search-container">
    <input
        className="search-box"
        type="text"
        placeholder="Search Projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />
</div>
<h3 className="stats">
    Total Projects: {projects.length}
</h3>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Technology</th>
            <th>Status</th>
            <th>GitHub</th>
            <th>Notes</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredProjects.map((project) => (

            <tr key={project[0]}>

              <td>{project[0]}</td>
              <td>{project[1]}</td>
              <td>{project[2]}</td>
              <td>
  {project[3] === "Completed" ? (
    <span className="completed">🟢 Completed</span>
  ) : project[3] === "Working" ? (
    <span className="progress">🟡 Working</span>
  ) : (
    <span className="planning">🔵 Planning</span>
  )}
</td>

              <td>

                {project[4] ? (

                  <a
  className="github-link"
  href={project[4]}
  target="_blank"
  rel="noopener noreferrer"
>
  🔗 GitHub
</a>
                ) : (

                  "N/A"

                )}

              </td>

              <td>{project[5]}</td>

              <td>

                <button
  className="edit-btn"
  onClick={() => handleEdit(project)}
>
  ✏️ Edit
</button>

                <button
  className="delete-btn"
  onClick={() => handleDelete(project[0])}
>
  🗑️ Delete
</button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default App;