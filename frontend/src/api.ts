import type { Reserva, SugerenciaMesa } from './types';
import { Ubicacion } from './types';

const API_URL = 'http://localhost:3000/api/alfredo';

export interface CrearReservaDto {
  nombreCliente: string;
  fechaHora: string;
  cantidadPersonas: number;
  preferencia: Ubicacion;
}

export interface SolicitarSugerenciaDto {
  fechaHora: string;
  cantidadPersonas: number;
  preferencia: Ubicacion;
}

export const api = {
  async crearReserva(dto: CrearReservaDto): Promise<Reserva> {
    const response = await fetch(`${API_URL}/reservas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dto),
    });

    if (!response.ok) {
      throw new Error('Error al crear la reserva');
    }

    return response.json();
  },

  async obtenerReservasActivas(): Promise<Reserva[]> {
    const response = await fetch(`${API_URL}/reservas`);

    if (!response.ok) {
      throw new Error('Error al obtener las reservas');
    }

    return response.json();
  },

  async solicitarSugerencia(
    dto: SolicitarSugerenciaDto,
  ): Promise<SugerenciaMesa> {
    const response = await fetch(`${API_URL}/reservas/sugerencia`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dto),
    });

    if (!response.ok) {
      throw new Error('Error al solicitar sugerencia');
    }

    return response.json();
  },
};
