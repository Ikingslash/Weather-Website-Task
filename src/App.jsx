import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=9150c1da3a0536bd1aa4c67f0c4cb554&q=${city}`
      );

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.log("Error fetching weather:", err);
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Weather Checker 🌦️</h2>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather}>Get Weather</button>

      {loading && <p>Loading...</p>}
      {weather && (
        <div>
          <h3>{weather.location.name}</h3>
          <p>Temperature: {weather.current.temp_c}°C</p>
          <p>Condition: {weather.current.condition.text}</p>
        </div>
      )}

    </div>
  );
}

export default App;