import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getMe(): { Nombre: string; Carne: string } {
    return {
      Nombre: 'Alfredo Chay Macario',
      Carne: "2890-20-9440",
    };
  }
}
