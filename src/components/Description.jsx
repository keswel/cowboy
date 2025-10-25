import React from "react";

function Description() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
        backgroundColor: "#1b1b1b", // dark space background
        fontFamily: "'Courier New', Courier, monospace", // sci-fi typewriter vibe
      }}
    >
      <div
        style={{
          backgroundColor: "#3e2b1f", // dark sepia/card color for contrast
          color: "#f5d5a0", // light sepia text for readability
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "5px 5px 20px rgba(0,0,0,0.7)",
          maxWidth: "450px",
          textAlign: "center",
          border: "2px solid #f5d5a0",
        }}
      >
        <h2 style={{ marginBottom: "1rem", fontFamily: "'Georgia', serif" }}>
          🚀 Space Bounty Hunter
        </h2>
        <p>
          Suit up, bounty hunter! The planet is under attack by vicious alien creatures.
        </p>
        <p>
          Your mission: fight off these threats, protect humanity, and survive the chaos.
        </p>
        <p>
          Explore dangerous worlds, upgrade your arsenal, and claim your rewards.
        </p>
        <p>
          Can you save the planet before it’s too late?
        </p>
      </div>
    </div>
  );
}

export default Description;
