-- CreateEnum
CREATE TYPE "Ubicacion" AS ENUM ('INTERIOR', 'TERRAZA');

-- CreateTable
CREATE TABLE "mesas" (
    "id" SERIAL NOT NULL,
    "numero" INTEGER NOT NULL,
    "capacidad" INTEGER NOT NULL,
    "ubicacion" "Ubicacion" NOT NULL,
    "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "mesas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reservas" (
    "id" SERIAL NOT NULL,
    "nombre_cliente" TEXT NOT NULL,
    "fecha_hora" TIMESTAMP(3) NOT NULL,
    "cantidad_personas" INTEGER NOT NULL,
    "preferencia" "Ubicacion" NOT NULL,
    "mesa_id" INTEGER,
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reservas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "historial_sugerencias" (
    "id" SERIAL NOT NULL,
    "preferencia" "Ubicacion" NOT NULL,
    "mesa_sugerida" INTEGER NOT NULL,
    "fecha_hora" TIMESTAMP(3) NOT NULL,
    "cantidad_personas" INTEGER NOT NULL,
    "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "historial_sugerencias_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "mesas_numero_key" ON "mesas"("numero");

-- AddForeignKey
ALTER TABLE "reservas" ADD CONSTRAINT "reservas_mesa_id_fkey" FOREIGN KEY ("mesa_id") REFERENCES "mesas"("id") ON DELETE SET NULL ON UPDATE CASCADE;
