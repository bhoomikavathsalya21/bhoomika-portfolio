
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Main portfolio stylesheet
import "./styles/index.css";

// Render the React application
const rootElement = document.getElementById("root");

if (!rootElement) {
    throw new Error('Root element with id "root" was not found in index.html');
}

createRoot(rootElement).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
