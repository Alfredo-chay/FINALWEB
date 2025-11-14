import { useState } from 'react';
import { FormularioReserva } from './components/FormularioReserva';
import { ListadoReservas } from './components/ListadoReservas';
import './App.css';

function App() {
  const [actualizarKey, setActualizarKey] = useState(0);

  const handleReservaCreada = () => {
    // Incrementar el key para forzar actualización del listado
    setActualizarKey((prev) => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sistema de Reservas - Restaurante</h1>
        <p className="student-info">
          <strong>Nombre:</strong> JOSÉ ALFREDO CHAY MACARIO<br />
          <strong>No. Carné:</strong> 2090-20-9440
        </p>
      </header>

      <main className="app-main">
        <FormularioReserva onReservaCreada={handleReservaCreada} />
        <ListadoReservas actualizarKey={actualizarKey} />
      </main>
    </div>
  );
}

export default App;
