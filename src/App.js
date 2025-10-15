import React, { useState } from "react";

const App = () => {
  const [city, setCity] = useState("");
  const [displayCity, setDisplayCity] = useState("");

  const handleSubmit = () => {
    if (city.trim() === "") {
      alert("Please enter a city name");
      return;
    }
    setDisplayCity(city);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Simple City Display</h1>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <button
        onClick={handleSubmit}
        style={{ padding: "10px 20px", marginLeft: "10px", fontSize: "16px" }}
      >
        Show City
      </button>

      {displayCity && (
        <p style={{ marginTop: "30px", fontSize: "18px" }}>
          You entered: <strong>{displayCity}</strong>
        </p>
      )}
    </div>
  );
};

export default App;
