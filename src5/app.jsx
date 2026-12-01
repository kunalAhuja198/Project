import React, { useState } from "react";
import "./App.css";

function Card({ name, darkMode }) {
  return (
    <div className="card">
      <h3>Name : {name}</h3>
      <hr />
      <p>This is a reusable Card component with name and Dark Mode as props.
      </p>
      <p>
        Dark Mode is : {darkMode ? "ON" : "OFF"}
      </p>
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loggedIn, setLoggedIn] = useState(true);

  if (!loggedIn) {
    return (
      <div className="logout-screen">
        <h2>You have logged out!</h2>
        <button onClick={() => setLoggedIn(true)}>
          Login Again
        </button>
      </div>
    );
  }

  return (
    <div className={darkMode ? "app dark" : "app light"}>

      {/* Header */}
      <header className="header">
        <div className="logo">⚡ My Dashboard</div>

        <input
          type="text"
          placeholder="Search here..."
          className="search"
        />

        <div className="header-buttons">
          <button onClick={() => setDarkMode(false)}>
            Light
          </button>

          <button onClick={() => setDarkMode(true)}>
            Dark
          </button>

          <button onClick={() => setLoggedIn(false)}>
            Logout
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="main">

        {/* Sidebar */}
        <aside className="sidebar">
          {/* <h3>Sidebar</h3>
          <ul>
            <li>🏠 Home</li>
            <li>👤 Profile</li>
            <li>⚙️ Settings</li>
            <li>📊 Dashboard</li>
          </ul> */}
        </aside>

        {/* Content */}
        <main className="content">
          <Card
            name="naam nhi kaam dekho"
            darkMode={darkMode}
          />
        </main>

      </div>
    </div>
  );
}

export default App;