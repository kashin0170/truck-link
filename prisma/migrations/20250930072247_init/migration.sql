-- CreateEnum
CREATE TYPE "Role" AS ENUM ('factory_owner', 'truck_owner', 'admin');

-- CreateEnum
CREATE TYPE "TruckType" AS ENUM ('open', 'container', 'refrigerated', 'trailer', 'tanker', 'Tyre_22', 'Tyre_16', 'Tyre_12', 'Tyre_10', 'Tyre_6', 'other');

-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('pending', 'confirmed', 'in_transit', 'completed', 'cancelled');

-- CreateTable
CREATE TABLE "User" (
    "id" BIGSERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "firebaseUid" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Truck" (
    "id" BIGSERIAL NOT NULL,
    "ownerId" BIGINT NOT NULL,
    "truckNumber" TEXT NOT NULL,
    "type" "TruckType" NOT NULL,
    "capacityTons" DECIMAL(65,30) NOT NULL,
    "lengthFt" DECIMAL(65,30),
    "widthFt" DECIMAL(65,30),
    "heightFt" DECIMAL(65,30),
    "availability" BOOLEAN NOT NULL DEFAULT true,
    "currentCity" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Truck_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Booking" (
    "id" BIGSERIAL NOT NULL,
    "factoryId" BIGINT NOT NULL,
    "truckId" BIGINT NOT NULL,
    "sourceCity" TEXT NOT NULL,
    "destinationCity" TEXT NOT NULL,
    "shipmentDate" DATE NOT NULL,
    "status" "BookingStatus" NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_firebaseUid_key" ON "User"("firebaseUid");

-- CreateIndex
CREATE UNIQUE INDEX "Truck_truckNumber_key" ON "Truck"("truckNumber");

-- CreateIndex
CREATE INDEX "Truck_ownerId_idx" ON "Truck"("ownerId");

-- CreateIndex
CREATE INDEX "Truck_currentCity_idx" ON "Truck"("currentCity");

-- CreateIndex
CREATE INDEX "Truck_type_idx" ON "Truck"("type");

-- CreateIndex
CREATE INDEX "Booking_factoryId_idx" ON "Booking"("factoryId");

-- CreateIndex
CREATE INDEX "Booking_truckId_idx" ON "Booking"("truckId");

-- CreateIndex
CREATE INDEX "Booking_status_idx" ON "Booking"("status");

-- CreateIndex
CREATE INDEX "Booking_shipmentDate_idx" ON "Booking"("shipmentDate");

-- AddForeignKey
ALTER TABLE "Truck" ADD CONSTRAINT "Truck_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_factoryId_fkey" FOREIGN KEY ("factoryId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Booking" ADD CONSTRAINT "Booking_truckId_fkey" FOREIGN KEY ("truckId") REFERENCES "Truck"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
