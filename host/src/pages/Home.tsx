import React from "react";
import Button from "../shared/components/Button";
import { formatDate } from "../shared/utils/formatDate";

const Home: React.FC = () => (
  <div style={{ padding: "2rem" }}>
    <h1>Host App — Home</h1>
    <p>Today: {formatDate(new Date())}</p>
    <Button label="Go to Todos" onClick={() => (window.location.href = "/todos")} />
  </div>
);

export default Home;
