import { Injectable } from '@nestjs/common';
import { TicketCreate } from './types/ticket-create';
import { PrismaService } from '../prisma/prisma.service';
import { TicketListFilterInput } from './types/ticket-list-filter';

@Injectable()
export class TicketRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findTicketsByOwnerId(ownerId: string) {
    return await this.prisma.ticket.findMany({
      where: { userId: ownerId },
    });
  }

  async findTicketsByUserIdAndFilters(
    userId: string,
    filters: TicketListFilterInput,
  ) {
    return await this.prisma.ticket.findMany({
      where: { userId: userId, status: filters.status },
      skip: (filters.page - 1) * filters.limit,
      take: filters.limit,
    });
  }

  async findTicketById(id: string) {
    return await this.prisma.ticket.findUnique({
      where: {
        id: id,
      },
    });
  }

  async createTicket(userId: string, data: TicketCreate) {
    return await this.prisma.ticket.create({
      data: {
        title: data.title,
        subject: data.subject,
        reason: data.reason,
        userId: userId,
      },
    });
  }
}
