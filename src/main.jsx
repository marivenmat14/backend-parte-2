
// src/main.jsx - CAMBIA ESTA LÍNEA
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './style.css'  // ← Cambia App.css por style.css

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)