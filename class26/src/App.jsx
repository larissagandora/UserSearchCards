import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Erro ao carregar usuários:", err));
  }, [1]);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="app">
      <header className="header">
        <title>Usuários</title>
        <h1>Usuários</h1>
        <input
          className="search"
          type="text"
          placeholder="Digite nome, e-mail ou username"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>
    <hr />
      <ul className="list">
        {filtered.map((u) => (
          <li className="card" key={u.id}>
            <div className="title">👤 {u.name}</div>
            <div className="muted">📧 {u.email}</div>
            <div className="username">✏️ {u.username}</div>
            <a
              className="link"
              href={`http://${u.website}`}
              target="_blank"
              rel="noreferrer"
            >
             🌐 {u.website}
            </a>
          </li>
        ))}
      </ul>
      <p>Showing {filtered.length} de {users.length} users</p>
      <button onClick={() => setSearch("")}>Clear filter</button>

      <footer className="footer">
      <p>Obrigada por visitar!</p>
    </footer>
    </div>
  );
 
}

export default App;