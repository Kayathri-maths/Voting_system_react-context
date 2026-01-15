import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { VoteProvider } from "./context/VoteContext.jsx";

createRoot(document.getElementById("root")).render(
  <VoteProvider>
    <App />
  </VoteProvider>
);
