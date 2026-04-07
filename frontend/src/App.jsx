import { useEffect, useState } from "react";
import config from "./config";

function App() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch(`${config.apiBaseUrl}/api/health`)
      .then((res) => res.json())
      .then((data) => {
        setStatus(`${data.message} | DB Time: ${data.databaseTime}`);
      })
      .catch(() => {
        setStatus("API connection failed");
      });
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1>App1 React Frontend</h1>
      <p>{status}</p>
    </div>
  );
}

export default App;
