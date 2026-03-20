import { useState } from "react";

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const [scores, setScores] = useState([]);
  const [draw, setDraw] = useState([]);

  const login = (email) => {
    localStorage.setItem("user", email);
    setUser(email);
  };

  const addScore = () => {
    const newScore = Math.floor(Math.random() * 45) + 1;
    let updated = [newScore, ...scores];
    if (updated.length > 5) updated.pop();
    setScores(updated);
  };

  const runDraw = () => {
    const numbers = Array.from({ length: 5 }, () =>
      Math.floor(Math.random() * 45) + 1
    );
    setDraw(numbers);
  };

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Login</h2>
        <input
          placeholder="Enter Email"
          onBlur={(e) => login(e.target.value)}
        />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome {user}</h1>

      <button onClick={addScore}>Add Score</button>
      {scores.map((s, i) => (
        <p key={i}>{s}</p>
      ))}

      <button onClick={runDraw}>Run Draw</button>
      <p>{draw.join(", ")}</p>
    </div>
  );
}