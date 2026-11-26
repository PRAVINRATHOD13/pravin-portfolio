
import React from "react";
import ReactDOM from "react-dom/client";

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

// Global CSS
import "./styles/Global.css";

// Component CSS
import "./styles/Navbar.css";
import "./styles/Hero.css";
import "./styles/About.css";
import "./styles/Skills.css";
import "./styles/Projects.css";
import "./styles/Contact.css";
import "./styles/Thunder.css";
import "./styles/FireCursor.css";

// Main Theme CSS (Keep Last)
import "./styles/Theme.css";

// Main App
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
