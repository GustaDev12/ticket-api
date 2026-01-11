-- DropForeignKey
ALTER TABLE "Ticket" DROP CONSTRAINT "Ticket_responsibleId_fkey";

-- AlterTable
ALTER TABLE "Ticket" ALTER COLUMN "responsibleId" DROP NOT NULL,
ALTER COLUMN "responsibleId" DROP DEFAULT;

-- AddForeignKey
ALTER TABLE "Ticket" ADD CONSTRAINT "Ticket_responsibleId_fkey" FOREIGN KEY ("responsibleId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
