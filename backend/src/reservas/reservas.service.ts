import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CrearReservaDto } from './dto/crear-reserva.dto';
import { SolicitarSugerenciaDto } from './dto/solicitar-sugerencia.dto';
import { Ubicacion, Mesa } from '@prisma/client';

@Injectable()
export class ReservasService {
  constructor(private prisma: PrismaService) {}

  async crearReserva(dto: CrearReservaDto) {
    return this.prisma.reserva.create({
      data: {
        nombreCliente: dto.nombreCliente,
        fechaHora: new Date(dto.fechaHora),
        cantidadPersonas: dto.cantidadPersonas,
        preferencia: dto.preferencia,
      },
      include: {
        mesa: true,
      },
    });
  }

  async obtenerReservasActivas() {
    return this.prisma.reserva.findMany({
      where: {
        activa: true,
      },
      include: {
        mesa: true,
      },
      orderBy: {
        fechaHora: 'asc',
      },
    });
  }

  async sugerirMesa(dto: SolicitarSugerenciaDto) {
    const fechaHora = new Date(dto.fechaHora);
    const cantidadPersonas = dto.cantidadPersonas;
    const preferencia = dto.preferencia;

    // Verificar la regla crítica: revisar los últimos 4 pedidos de sugerencia
    const ultimasSugerencias = await this.prisma.historialSugerencia.findMany({
      take: 4,
      orderBy: {
        creadoEn: 'desc',
      },
    });

    // Verificar si estamos en hora pico (19:30 - 21:00)
    const hora = fechaHora.getHours();
    const minutos = fechaHora.getMinutes();
    const horaEnMinutos = hora * 60 + minutos;
    const horaPicoInicio = 19 * 60 + 30; // 19:30
    const horaPicoFin = 21 * 60; // 21:00
    const esHoraPico =
      horaEnMinutos >= horaPicoInicio && horaEnMinutos <= horaPicoFin;

    // Aplicar regla crítica
    let ubicacionForzada: Ubicacion | null = null;
    if (ultimasSugerencias.length === 4 && esHoraPico) {
      const reservasTerraza = ultimasSugerencias.filter(
        (s) => s.preferencia === 'TERRAZA',
      ).length;
      const reservasInterior = ultimasSugerencias.filter(
        (s) => s.preferencia === 'INTERIOR',
      ).length;

      // Si hubo más reservas en terraza que en interior, forzar solo mesas interiores
      if (reservasTerraza > reservasInterior) {
        ubicacionForzada = 'INTERIOR';
      }
    }

    // Obtener todas las mesas
    const todasLasMesas = await this.prisma.mesa.findMany();

    // Obtener mesas ocupadas en la fecha/hora solicitada
    const reservasEnFechaHora = await this.prisma.reserva.findMany({
      where: {
        fechaHora: fechaHora,
        activa: true,
      },
      select: {
        mesaId: true,
      },
    });

    const mesasOcupadas = new Set(
      reservasEnFechaHora.map((r) => r.mesaId).filter((id) => id !== null),
    );

    // Filtrar mesas disponibles
    let mesasDisponibles = todasLasMesas.filter(
      (mesa) => !mesasOcupadas.has(mesa.id),
    );

    // Aplicar ubicación forzada si es necesario
    if (ubicacionForzada) {
      mesasDisponibles = mesasDisponibles.filter(
        (mesa) => mesa.ubicacion === ubicacionForzada,
      );
    }

    // Buscar la mejor mesa según:
    // 1. Capacidad más cercana (que sea >= a la cantidad de personas)
    // 2. Coincida la preferencia del cliente (si no hay ubicación forzada)
    let mejorMesa: Mesa | null = null;

    // Primero intentar encontrar mesa con la preferencia del cliente (si no hay ubicación forzada)
    if (!ubicacionForzada) {
      const mesasConPreferencia = mesasDisponibles.filter(
        (mesa) =>
          mesa.ubicacion === preferencia && mesa.capacidad >= cantidadPersonas,
      );

      if (mesasConPreferencia.length > 0) {
        // Ordenar por capacidad más cercana
        mesasConPreferencia.sort((a, b) => a.capacidad - b.capacidad);
        mejorMesa = mesasConPreferencia[0];
      }
    }

    // Si no se encontró con preferencia, buscar cualquier mesa disponible
    if (!mejorMesa) {
      const mesasConCapacidad = mesasDisponibles.filter(
        (mesa) => mesa.capacidad >= cantidadPersonas,
      );

      if (mesasConCapacidad.length > 0) {
        // Ordenar por capacidad más cercana
        mesasConCapacidad.sort((a, b) => a.capacidad - b.capacidad);
        mejorMesa = mesasConCapacidad[0];
      }
    }

    // Registrar la sugerencia en el historial
    if (mejorMesa) {
      await this.prisma.historialSugerencia.create({
        data: {
          preferencia: preferencia,
          mesaSugerida: mejorMesa.numero,
          fechaHora: fechaHora,
          cantidadPersonas: cantidadPersonas,
        },
      });
    }

    return {
      mesa: mejorMesa,
      mensaje: mejorMesa
        ? `Mesa ${mejorMesa.numero} sugerida (${mejorMesa.ubicacion}, capacidad: ${mejorMesa.capacidad})`
        : 'No hay mesas disponibles para la fecha y hora solicitada',
      aplicoReglaCritica: ubicacionForzada !== null,
    };
  }

  async obtenerMesas() {
    return this.prisma.mesa.findMany({
      orderBy: {
        numero: 'asc',
      },
    });
  }
}
