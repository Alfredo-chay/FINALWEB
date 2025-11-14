import { useEffect, useState } from 'react';
import { api } from '../api';
import type { Reserva } from '../types';
import './ListadoReservas.css';

interface Props {
  actualizarKey: number;
}

export const ListadoReservas = ({ actualizarKey }: Props) => {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    cargarReservas();
  }, [actualizarKey]);

  const cargarReservas = async () => {
    setCargando(true);
    setError(null);

    try {
      const data = await api.obtenerReservasActivas();
      setReservas(data);
    } catch (err) {
      setError('Error al cargar las reservas');
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  const formatearFechaHora = (fechaHora: string) => {
    const fecha = new Date(fechaHora);
    return fecha.toLocaleString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (cargando) {
    return <div className="listado-reservas loading">Cargando reservas...</div>;
  }

  if (error) {
    return <div className="listado-reservas error">{error}</div>;
  }

  return (
    <div className="listado-reservas">
      <h2>Reservas Activas</h2>

      {reservas.length === 0 ? (
        <p className="no-reservas">No hay reservas activas</p>
      ) : (
        <div className="reservas-grid">
          {reservas.map((reserva) => (
            <div key={reserva.id} className="reserva-card">
              <div className="reserva-header">
                <h3>{reserva.nombreCliente}</h3>
                <span className={`badge ${reserva.preferencia.toLowerCase()}`}>
                  {reserva.preferencia}
                </span>
              </div>

              <div className="reserva-details">
                <div className="detail-row">
                  <span className="label">Fecha y Hora:</span>
                  <span className="value">
                    {formatearFechaHora(reserva.fechaHora)}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="label">Personas:</span>
                  <span className="value">{reserva.cantidadPersonas}</span>
                </div>

                {reserva.mesa && (
                  <div className="detail-row">
                    <span className="label">Mesa Asignada:</span>
                    <span className="value mesa-asignada">
                      Mesa {reserva.mesa.numero} (Capacidad:{' '}
                      {reserva.mesa.capacidad})
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
