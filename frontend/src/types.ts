export const Ubicacion = {
  INTERIOR: 'INTERIOR',
  TERRAZA: 'TERRAZA',
} as const;

export type Ubicacion = typeof Ubicacion[keyof typeof Ubicacion];

export interface Mesa {
  id: number;
  numero: number;
  capacidad: number;
  ubicacion: Ubicacion;
  creadoEn: string;
}

export interface Reserva {
  id: number;
  nombreCliente: string;
  fechaHora: string;
  cantidadPersonas: number;
  preferencia: Ubicacion;
  mesaId?: number;
  mesa?: Mesa;
  activa: boolean;
  creadoEn: string;
}

export interface SugerenciaMesa {
  mesa: Mesa | null;
  mensaje: string;
  aplicoReglaCritica: boolean;
}
