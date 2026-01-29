import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import './App.css';

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        expand: () => void;
        showConfirm: (message: string, callback: (ok: boolean) => void) => void;
        showAlert: (message: string) => void;
      };
    };
  }
}

function App() {
  React.useEffect(() => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.expand();
    }
  }, []);

  const sendSignal = () => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.showConfirm(
        "¿Quieres generar una nueva señal ahora?",
        (ok) => {
          if (ok) {
            tg.showAlert("Generando señal... ¡Espera un momento!");
          }
        }
      );
    } else {
      alert("Generando señal... ¡Espera un momento!");
    }
  };

  return (
    <>
      <div className="App">
        <h1>Bienvenido al Panel de Señales</h1>
        <p>Presiona el botón para recibir la última actualización.</p>
        <button className="btn" onClick={sendSignal}>
          Generar Señal
        </button>
      </div>
      <Analytics />
    </>
  );
}

export default App;
