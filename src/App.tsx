import React, { useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import './App.css';

declare global {
  interface Window {
    Telegram?: any;
  }
}

function App() {
  useEffect(() => {
    // Initialize Telegram WebApp if available
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.expand();
    }
  }, []);

  const sendSignal = () => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.showConfirm("¿Quieres generar una nueva señal ahora?", (ok: boolean) => {
        if (ok) tg.showAlert("Generando señal... ¡Espera un momento!");
      });
    } else {
      alert("Generando señal... ¡Espera un momento!");
    }
  };

  return (
    <div className="App">
      <h1>Bienvenido al Panel de Señales</h1>
      <p>Presiona el botón para recibir la última actualización.</p>
      <button className="btn" onClick={sendSignal}>
        Generar Señal
      </button>
      <SpeedInsights />
    </div>
  );
}

export default App;
