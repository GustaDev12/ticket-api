import { TicketReason } from 'src/generated/prisma';

export type TicketCreate = {
  title: string;
  subject: string;
  reason: TicketReason;
};
