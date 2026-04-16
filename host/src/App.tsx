import React, { Suspense } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";

// Dynamically import the remote Todo module
const TodoApp = React.lazy(() => import("moduleApp/TodoApp"));

const App: React.FC = () => (
  <div>
    <nav style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb" }}>
      <Link to="/" style={{ marginRight: "1rem" }}>
        Home
      </Link>
      <Link to="/todos">Todos</Link>
    </nav>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/todos"
        element={
          <Suspense fallback={<div>Loading Todo Module...</div>}>
            <TodoApp />
          </Suspense>
        }
      />
    </Routes>
  </div>
);

export default App;
