import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SoftwareChamber } from "./screens/SoftwareChamber";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <SoftwareChamber />
  </StrictMode>,
);
