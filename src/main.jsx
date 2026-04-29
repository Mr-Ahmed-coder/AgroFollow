import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AgriFlowProvider } from "./context/AgriFlowContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AgriFlowProvider>
        <App />
      </AgriFlowProvider>
    </BrowserRouter>
  </React.StrictMode>
);
