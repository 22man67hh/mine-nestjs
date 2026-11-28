/*
  Warnings:

  - Changed the type of `plantDate` on the `Crop` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Crop" DROP COLUMN "plantDate",
ADD COLUMN     "plantDate" TIMESTAMP(3) NOT NULL;
