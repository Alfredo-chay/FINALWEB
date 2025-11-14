import { Controller, Get, Post, Body } from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { CrearReservaDto } from './dto/crear-reserva.dto';
import { SolicitarSugerenciaDto } from './dto/solicitar-sugerencia.dto';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  @Post()
  async crearReserva(@Body() dto: CrearReservaDto) {
    return this.reservasService.crearReserva(dto);
  }

  @Get()
  async obtenerReservasActivas() {
    return this.reservasService.obtenerReservasActivas();
  }

  @Post('sugerencia')
  async sugerirMesa(@Body() dto: SolicitarSugerenciaDto) {
    return this.reservasService.sugerirMesa(dto);
  }

  @Get('mesas')
  async obtenerMesas() {
    return this.reservasService.obtenerMesas();
  }
}
