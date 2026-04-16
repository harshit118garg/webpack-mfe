import React, { Suspense, useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import { fetchModules, loadComponent, ModuleConfig } from "./dynamicFederation";

const App: React.FC = () => {
  const [modules, setModules] = useState<ModuleConfig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchModules().then((mods) => {
      setModules(mods);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading modules...</div>;

  return (
    <div>
      <nav style={{ padding: "1rem", borderBottom: "1px solid #e5e7eb" }}>
        <Link to="/" style={{ marginRight: "1rem" }}>
          Home
        </Link>
        {modules.map((mod) => (
          <Link key={mod.route} to={mod.route} style={{ marginRight: "1rem" }}>
            {mod.name}
          </Link>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        {modules.map((mod) => {
          const Component = React.lazy(async () => {
            const module = await loadComponent(mod.name, mod.url, mod.component);
            return { default: module };
          });
          return (
            <Route
              key={mod.route}
              path={mod.route}
              element={
                <Suspense fallback={<div>Loading {mod.name}...</div>}>
                  <Component />
                </Suspense>
              }
            />
          );
        })}
      </Routes>
    </div>
  );
};

export default App;
