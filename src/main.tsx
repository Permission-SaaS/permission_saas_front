import { App } from "@/app/App";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// As fontes do branding vêm do próprio build (pacotes @fontsource), sem pedir nada a terceiros.
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/nunito";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
