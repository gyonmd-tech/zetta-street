import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterApp } from "./router.tsx";
import { SiteErrorBoundary } from "./components/AppStates";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SiteErrorBoundary>
      <RouterApp />
    </SiteErrorBoundary>
  </StrictMode>,
);
