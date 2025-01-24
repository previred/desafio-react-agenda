import React from "react";
import ReactDOM from "react-dom/client"; // Usa `react-dom/client` para React 18+
import App from "./App";
import "antd/dist/reset.css"; // Para estilos de Ant Design
import "./index.css"; // Si tienes estilos personalizados

// Obtén el contenedor raíz
const container = document.getElementById("root");

// Crea el root con React 18+
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}


