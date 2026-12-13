// =====================================================================================
//  main.jsx  —  PUNTO DE ENTRADA DEL BUSCADOR DE USUARIOS (proyecto Vite)
// =====================================================================================
//  Primer fichero de React que se ejecuta. Busca el <div id="root"> de index.html
//  y pinta dentro el componente App.
//  Orden:  index.html -> main.jsx -> App.jsx -> Header / Formulario / Resultados
// =====================================================================================

// StrictMode: envoltorio que solo actúa en desarrollo y avisa de malas prácticas.
import { StrictMode } from 'react'
// createRoot: crea la "raíz" de React sobre un elemento del HTML.
import { createRoot } from 'react-dom/client'
// Componente principal de la app.
import App from './App.jsx'
// Estilos globales de la página.
import './index.css'

// 1) Buscamos <div id="root">  2) lo convertimos en raíz de React  3) pintamos <App/> dentro.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
