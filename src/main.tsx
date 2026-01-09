import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

try {
  const root = createRoot(rootElement);
  root.render(<App />);
} catch (error) {
  console.error("Error rendering app:", error);
  rootElement.innerHTML = `
    <div style="padding: 2rem; font-family: system-ui; text-align: center;">
      <h1 style="color: red;">Error al cargar la aplicación</h1>
      <p>Por favor, revisa la consola del navegador para más detalles.</p>
      <pre style="text-align: left; background: #f5f5f5; padding: 1rem; margin-top: 1rem; border-radius: 4px; overflow: auto;">
${error instanceof Error ? error.stack : String(error)}
      </pre>
    </div>
  `;
}
