import { IsString, IsDateString, IsInt, Min, IsEnum } from 'class-validator';
import { Ubicacion } from '@prisma/client';

export class CrearReservaDto {
  @IsString()
  nombreCliente: string;

  @IsDateString()
  fechaHora: string;

  @IsInt()
  @Min(1)
  cantidadPersonas: number;

  @IsEnum(Ubicacion)
  preferencia: Ubicacion;
}
