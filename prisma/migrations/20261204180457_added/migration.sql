-- AlterTable
ALTER TABLE "crop_expenses" ADD COLUMN     "supplyId" INTEGER;

-- CreateIndex
CREATE INDEX "crop_expenses_supplyId_idx" ON "crop_expenses"("supplyId");

-- AddForeignKey
ALTER TABLE "crop_expenses" ADD CONSTRAINT "crop_expenses_supplyId_fkey" FOREIGN KEY ("supplyId") REFERENCES "farm_supplies"("id") ON DELETE SET NULL ON UPDATE CASCADE;
