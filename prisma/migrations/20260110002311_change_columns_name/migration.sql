/*
  Warnings:

  - You are about to drop the column `category` on the `Ticket` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "TicketReason" AS ENUM ('DÚVIDAS', 'ELABORAÇÃO', 'OUTROS');

-- AlterTable
ALTER TABLE "Ticket" DROP COLUMN "category",
ADD COLUMN     "reason" "TicketReason" NOT NULL DEFAULT 'OUTROS';

-- DropEnum
DROP TYPE "TicketCategory";
