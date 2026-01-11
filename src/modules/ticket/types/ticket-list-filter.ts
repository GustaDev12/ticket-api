import { TicketStatus } from 'src/generated/prisma';

export type TicketListFilterInput = {
  status: TicketStatus;
  page: number;
  limit: number;
};
