import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./design.css";

function Site() {
  React.useEffect(() => {
    window.yatraFinishLoading?.();
  }, []);
  return <App />;
}

createRoot(document.getElementById("root")).render(<Site />);
