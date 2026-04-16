import React from "react";
import TodoApp from "./components/TodoApp";

// Standalone dev mode — runs without host
const App: React.FC = () => (
  <div>
    <h3 style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb" }}>
      Module App (Standalone Dev)
    </h3>
    <TodoApp />
  </div>
);

export default App;