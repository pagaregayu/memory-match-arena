import React from "react";
import ReactDOM from "react-dom/client";
import ReactGA from "react-ga4";

import App from "./App";
import "./index.css";

import { registerSW }
from "virtual:pwa-register";

registerSW({
  immediate: true,
});
ReactGA.initialize(
  "G-P6E5T1SE3L"
);
ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);