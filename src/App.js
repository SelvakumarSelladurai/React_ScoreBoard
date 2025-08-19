import React, { useState, useEffect } from "react";

function App() {
  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [overs, setOvers] = useState(0);

  useEffect(() => {
    setOvers(`${Math.floor(balls / 6)}.${balls % 6}`);
  }, [balls]);

  const addRuns = (runs) => {
    setScore(score + runs);
    setBalls(balls + 1);
  };

  const addWicket = () => {
    if (wickets < 10) {
      setWickets(wickets + 1);
      setBalls(balls + 1);
    }
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>
      <h2 style={{ color: "purple" }}>useState and useEffect</h2>
      <h3>Cricket Scoreboard</h3>
      <p><strong>Score:</strong> {score}</p>
      <p><strong>Wickets:</strong> {wickets}</p>
      <p><strong>Balls:</strong> {balls}</p>
      <p><strong>Overs:</strong> {overs}</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button onClick={() => addRuns(1)}>1 Run</button>
        <button onClick={() => addRuns(2)}>2 Runs</button>
        <button onClick={() => addRuns(3)}>3 Runs</button>
        <button onClick={() => addRuns(4)}>4 Runs</button>
        <button onClick={() => addRuns(6)}>6 Runs</button>
      </div>
      <div style={{ marginTop: "10px" }}>
        <button
          style={{
            backgroundColor: "red",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px"
          }}
          onClick={addWicket}
        >
          Wicket
        </button>
      </div>
    </div>
  );
}

export default App;
