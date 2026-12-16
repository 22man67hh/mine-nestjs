/*
  Warnings:

  - You are about to alter the column `quantity` on the `crop_expenses` table. The data in that column could be lost. The data in that column will be cast from `Integer` to `Decimal(10,2)`.
  - Made the column `quantity` on table `crop_expenses` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "crop_expenses" ADD COLUMN     "fieldArea" DOUBLE PRECISION DEFAULT 0.0,
ADD COLUMN     "fieldUnit" TEXT,
ALTER COLUMN "quantity" SET NOT NULL,
ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(10,2);
