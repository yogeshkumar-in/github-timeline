import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");

  const fetchRepos = async () => {
    setError("");

    try {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos`
      );

      if (!res.ok) {
        throw new Error("User not found");
      }

      const data = await res.json();
      setRepos(data);
    } catch (err) {
      setError("Invalid GitHub username");
      setRepos([]);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>GitHub Timeline</h1>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={fetchRepos}>Generate</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="timeline">
        {repos.map((repo) => (
          <div className="timeline-item" key={repo.id}>
            
            <a href={repo.html_url} target="_blank">
              <h3>{repo.name}</h3>
            </a>

            <p>{repo.description || "No description available"}</p>

            <p>⭐ {repo.stargazers_count}</p>

            <small>{new Date(repo.created_at).toDateString()}</small>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;