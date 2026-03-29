import React, { useState } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {

    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {

      const response = await fetch(
        `https://wttr.in/${city}?format=j1`
      );

      const data = await response.json();

      // Extract data properly
      setWeather({
        name: city,
        temp: data.current_condition[0].temp_C,
        desc: data.current_condition[0].weatherDesc[0].value,
        humidity: data.current_condition[0].humidity
      });

    } catch (err) {
      setError("City not found or network error");
    }

    setLoading(false);
  };

  return (
    <div className="container">

      <h1>🌤 Weather Dashboard</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={fetchWeather}>
          Get Weather
        </button>
      </div>

      {loading && <p>Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">

          <h2>{weather.name}</h2>
          <h3>{weather.temp}°C</h3>
          <p>{weather.desc}</p>
          <p>Humidity: {weather.humidity}%</p>

        </div>
      )}

    </div>
  );
}

export default App;