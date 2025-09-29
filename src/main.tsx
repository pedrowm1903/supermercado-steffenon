import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";  // ← SÓ ADICIONE ESTA LINHA
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>  {/* ← E ADICIONE ESTAS DUAS TAGS */}
    <App />
  </BrowserRouter>
);
