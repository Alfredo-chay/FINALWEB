import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Limpiar datos existentes
  await prisma.historialSugerencia.deleteMany();
  await prisma.reserva.deleteMany();
  await prisma.mesa.deleteMany();

  // Crear 8 mesas con diferentes capacidades
  const mesas = await Promise.all([
    // Mesas interiores
    prisma.mesa.create({
      data: { numero: 1, capacidad: 2, ubicacion: 'INTERIOR' },
    }),
    prisma.mesa.create({
      data: { numero: 2, capacidad: 4, ubicacion: 'INTERIOR' },
    }),
    prisma.mesa.create({
      data: { numero: 3, capacidad: 4, ubicacion: 'INTERIOR' },
    }),
    prisma.mesa.create({
      data: { numero: 4, capacidad: 6, ubicacion: 'INTERIOR' },
    }),

    // Mesas terraza
    prisma.mesa.create({
      data: { numero: 5, capacidad: 2, ubicacion: 'TERRAZA' },
    }),
    prisma.mesa.create({
      data: { numero: 6, capacidad: 4, ubicacion: 'TERRAZA' },
    }),
    prisma.mesa.create({
      data: { numero: 7, capacidad: 6, ubicacion: 'TERRAZA' },
    }),
    prisma.mesa.create({
      data: { numero: 8, capacidad: 8, ubicacion: 'TERRAZA' },
    }),
  ]);

  console.log('✅ Seed completado exitosamente');
  console.log(`📊 Se crearon ${mesas.length} mesas`);
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
