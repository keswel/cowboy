// src/UnityGame.js
import React from "react";

export default function UnityGame() {
  return (
    <iframe
      src="/unitybuild/index.html"
      title="Unity Game"
      width="100%"
      height="100%"
      allowFullScreen
      style={{ display: "block",  border: "none" }} 
    />
  );
}
