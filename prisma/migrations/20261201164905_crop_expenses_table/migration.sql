-- CreateEnum
CREATE TYPE "ExpenseType" AS ENUM ('FERTILIZER', 'PESTICIDE', 'SEEDS', 'LABOR', 'IRRIGATION', 'TRANSPORTATION', 'OTHER');

-- CreateTable
CREATE TABLE "crop_expenses" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "expense" "ExpenseType" NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "quantity" INTEGER,
    "unit" TEXT,
    "expenseDate" TIMESTAMP(3) NOT NULL,
    "note" TEXT,
    "isParma" BOOLEAN NOT NULL DEFAULT false,
    "isPaid" BOOLEAN NOT NULL DEFAULT false,
    "cropId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "crop_expenses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "crop_expenses_cropId_idx" ON "crop_expenses"("cropId");

-- CreateIndex
CREATE INDEX "crop_expenses_expenseDate_idx" ON "crop_expenses"("expenseDate");

-- AddForeignKey
ALTER TABLE "crop_expenses" ADD CONSTRAINT "crop_expenses_cropId_fkey" FOREIGN KEY ("cropId") REFERENCES "Crop"("id") ON DELETE CASCADE ON UPDATE CASCADE;
