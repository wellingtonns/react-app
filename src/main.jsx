import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <main>
      <section>
        <p className="eyebrow">Nixpacks test</p>
        <h1>React app</h1>
        <p>Frontend build sample for the reusable pipeline.</p>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
