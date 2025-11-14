import { useState } from 'react';
import { api } from '../api';
import type { SugerenciaMesa } from '../types';
import { Ubicacion } from '../types';
import './FormularioReserva.css';

interface Props {
  onReservaCreada: () => void;
}

export const FormularioReserva = ({ onReservaCreada }: Props) => {
  const [nombreCliente, setNombreCliente] = useState('');
  const [fechaHora, setFechaHora] = useState('');
  const [cantidadPersonas, setCantidadPersonas] = useState(1);
  const [preferencia, setPreferencia] = useState<Ubicacion>(Ubicacion.INTERIOR);
  const [sugerencia, setSugerencia] = useState<SugerenciaMesa | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSolicitarSugerencia = async () => {
    if (!fechaHora || cantidadPersonas < 1) {
      setError('Por favor complete fecha/hora y cantidad de personas');
      return;
    }

    setCargando(true);
    setError(null);

    try {
      const result = await api.solicitarSugerencia({
        fechaHora,
        cantidadPersonas,
        preferencia,
      });
      setSugerencia(result);
    } catch (err) {
      setError('Error al solicitar sugerencia');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombreCliente || !fechaHora || cantidadPersonas < 1) {
      setError('Por favor complete todos los campos');
      return;
    }

    setCargando(true);
    setError(null);

    try {
      await api.crearReserva({
        nombreCliente,
        fechaHora,
        cantidadPersonas,
        preferencia,
      });

      setNombreCliente('');
      setFechaHora('');
      setCantidadPersonas(1);
      setPreferencia(Ubicacion.INTERIOR);
      setSugerencia(null);

      onReservaCreada();
    } catch (err) {
      setError('Error al crear la reserva');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="formulario-reserva">
      <h2>Nueva Reserva</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombreCliente">Nombre del Cliente</label>
          <input
            type="text"
            id="nombreCliente"
            value={nombreCliente}
            onChange={(e) => setNombreCliente(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fechaHora">Fecha y Hora</label>
          <input
            type="datetime-local"
            id="fechaHora"
            value={fechaHora}
            onChange={(e) => setFechaHora(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="cantidadPersonas">Cantidad de Personas</label>
          <input
            type="number"
            id="cantidadPersonas"
            min="1"
            value={cantidadPersonas}
            onChange={(e) => setCantidadPersonas(parseInt(e.target.value))}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="preferencia">Preferencia</label>
          <select
            id="preferencia"
            value={preferencia}
            onChange={(e) => setPreferencia(e.target.value as Ubicacion)}
          >
            <option value={Ubicacion.INTERIOR}>Interior</option>
            <option value={Ubicacion.TERRAZA}>Terraza</option>
          </select>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={handleSolicitarSugerencia}
            disabled={cargando}
            className="btn-sugerencia"
          >
            Sugerir Mesa
          </button>
          <button type="submit" disabled={cargando} className="btn-crear">
            Crear Reserva
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {sugerencia && (
        <div className="sugerencia-resultado">
          <h3>Sugerencia de Mesa</h3>
          <p>{sugerencia.mensaje}</p>
          {sugerencia.aplicoReglaCritica && (
            <p className="regla-critica">
              Mayor demanda en terraza en hora
              pico
            </p>
          )}
        </div>
      )}
    </div>
  );
};
