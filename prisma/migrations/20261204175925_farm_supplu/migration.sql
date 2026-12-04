-- CreateEnum
CREATE TYPE "IncomeSource" AS ENUM ('HARVEST_SALE', 'BYPRODUCT_SALE', 'SUBSIDY', 'INSURANCE_CLAIM', 'OTHER');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PAID', 'PENDING', 'PARTIAL', 'CANCELLED', 'DUE');

-- CreateEnum
CREATE TYPE "SupplyCategory" AS ENUM ('SEEDS', 'FERTILIZERS', 'PESTICIDES', 'EQUIPMENT', 'FEED', 'MEDICALSupplies', 'OTHER');

-- CreateEnum
CREATE TYPE "SupplyUnit" AS ENUM ('KG', 'TON', 'CRATES', 'LITERS', 'PKT', 'ML', 'GM', 'PCS', 'BTL', 'BAGs', 'CAN', 'OTHER');

-- CreateTable
CREATE TABLE "crop_incomes" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "source" "IncomeSource" NOT NULL DEFAULT 'HARVEST_SALE',
    "quantity" DOUBLE PRECISION,
    "unit" TEXT,
    "pricePerUnit" DECIMAL(10,2),
    "totalAmount" DECIMAL(10,2) NOT NULL,
    "incomeDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "buyerName" TEXT,
    "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'PAID',
    "notes" TEXT,
    "receiptUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "cropId" INTEGER NOT NULL,

    CONSTRAINT "crop_incomes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "farm_supplies" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "category" "SupplyCategory" NOT NULL,
    "purchaseUnit" "SupplyUnit" NOT NULL,
    "consumeUnit" "SupplyUnit" NOT NULL,
    "availableQuantity" DOUBLE PRECISION,
    "avgPricePerUnit" DECIMAL(10,2),
    "lowStockThreshold" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "farm_supplies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "supply_purchases" (
    "id" SERIAL NOT NULL,
    "quantity" DOUBLE PRECISION NOT NULL,
    "totalCost" DECIMAL(10,2) NOT NULL,
    "pricePerUnit" DECIMAL(10,2) NOT NULL,
    "purchaseDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "paymentStatus" "PaymentStatus" NOT NULL DEFAULT 'PAID',
    "paidAmount" DECIMAL(10,2) NOT NULL,
    "supplierName" TEXT,
    "notes" TEXT,
    "supplyId" INTEGER NOT NULL,

    CONSTRAINT "supply_purchases_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "crop_incomes_cropId_idx" ON "crop_incomes"("cropId");

-- CreateIndex
CREATE INDEX "crop_incomes_incomeDate_idx" ON "crop_incomes"("incomeDate");

-- CreateIndex
CREATE INDEX "farm_supplies_userId_idx" ON "farm_supplies"("userId");

-- CreateIndex
CREATE INDEX "farm_supplies_name_idx" ON "farm_supplies"("name");

-- CreateIndex
CREATE UNIQUE INDEX "farm_supplies_userId_name_key" ON "farm_supplies"("userId", "name");

-- CreateIndex
CREATE INDEX "supply_purchases_supplyId_idx" ON "supply_purchases"("supplyId");

-- AddForeignKey
ALTER TABLE "crop_incomes" ADD CONSTRAINT "crop_incomes_cropId_fkey" FOREIGN KEY ("cropId") REFERENCES "Crop"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "farm_supplies" ADD CONSTRAINT "farm_supplies_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "supply_purchases" ADD CONSTRAINT "supply_purchases_supplyId_fkey" FOREIGN KEY ("supplyId") REFERENCES "farm_supplies"("id") ON DELETE CASCADE ON UPDATE CASCADE;
