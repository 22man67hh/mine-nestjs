-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "CattleType" AS ENUM ('COW', 'BUFFALO', 'BULL', 'OX', 'CALF', 'GOAT', 'HEN', 'OTHER');

-- CreateEnum
CREATE TYPE "CattleStage" AS ENUM ('CALF', 'HEIFER', 'LACTATING', 'DRY', 'PREGNANT', 'BREEDING', 'EGG');

-- CreateEnum
CREATE TYPE "HealthStatus" AS ENUM ('HEALTHY', 'SICK', 'UNDER_TREATMENT', 'QUARANTINED', 'SOLD', 'DECEASED');

-- CreateTable
CREATE TABLE "Cattle" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "tagNumber" TEXT NOT NULL,
    "breed" TEXT NOT NULL,
    "gender" "Gender" NOT NULL,
    "cattleType" "CattleType" NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "ageInMonths" INTEGER,
    "weight" DOUBLE PRECISION,
    "stage" "CattleStage" NOT NULL,
    "healthStatus" "HealthStatus" NOT NULL DEFAULT 'HEALTHY',
    "image" TEXT,
    "description" TEXT,
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cattle_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Cattle_userId_tagNumber_key" ON "Cattle"("userId", "tagNumber");

-- AddForeignKey
ALTER TABLE "Cattle" ADD CONSTRAINT "Cattle_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
