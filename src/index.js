import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./features/components/behind-the-scenes/App.js";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
