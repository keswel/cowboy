// src/App.js
import React from "react";
import UnityGame from "./UnityGame";
import cowboyBackground from "./assets/cowboy_background.jpg";
import Description from "./components/Description.jsx";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    boxSizing: "border-box",
    backgroundImage: `
      linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
      url(${cowboyBackground})
    `,
    backgroundSize: "500px",
  },
  header: {
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "2px",
    color: "#fff",
    borderRadius: "4px",
    padding: "10px",
  },
  gameContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "55vw",
    height: "60vh",
    border: "4px solid #D98B2B",
    boxSizing: "border-box",
    backgroundColor: "transparent",
  },
  descriptionSection: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    width: "100vw",
    boxSizing: "border-box",
  },
};

function App() {
  return (
    <div style={styles.container}>
      <div> 

      </div>
      <header style={styles.header}>
        <h1>bounty hunter</h1>
      </header>

      <div style={styles.gameContainer}>
        <UnityGame />
      </div>

      <section style={styles.descriptionSection}>
      </section>
    </div>
    
  );
}

export default App;
