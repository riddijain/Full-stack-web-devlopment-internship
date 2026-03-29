import React, { useState } from "react";
import "./App.css";

function App() {

  const moods = {
    Happy: { emoji: "😊", color: "#ffe066" },
    Sad: { emoji: "😢", color: "#74c0fc" },
    Angry: { emoji: "😡", color: "#ff6b6b" },
    Relaxed: { emoji: "😌", color: "#b2f2bb" },
    Excited: { emoji: "🤩", color: "#ffd8a8" }
  };

  const [currentMood, setCurrentMood] = useState("");
  const [history, setHistory] = useState([]);

  const selectMood = (mood) => {
    setCurrentMood(mood);
    setHistory([...history, mood]);
  };

  const resetMood = () => {
    setCurrentMood("");
  };

  return (
    <div
      className="container"
      style={{
        backgroundColor: currentMood ? moods[currentMood].color : "#f5f6ff"
      }}
    >
      <h1>Mood Tracker</h1>
      <p>Select your current mood</p>

      <div className="buttons">
        {Object.keys(moods).map((mood) => (
          <button key={mood} onClick={() => selectMood(mood)}>
            {moods[mood].emoji} {mood}
          </button>
        ))}
      </div>

      {currentMood && (
        <div className="result">
          <h2>Your Mood</h2>
          <div className="emoji">{moods[currentMood].emoji}</div>
          <p>{currentMood}</p>

          <button className="reset" onClick={resetMood}>
            Reset Mood
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div className="history">
          <h3>Mood History</h3>
          <ul>
            {history.map((mood, index) => (
              <li key={index}>
                {moods[mood].emoji} {mood}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;