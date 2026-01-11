import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { TicketCreate } from './types/ticket-create';
import { TicketRepository } from './ticket.repository';
import { TicketListFilterInput } from './types/ticket-list-filter';

@Injectable()
export class TicketService {
  constructor(private readonly ticketRepository: TicketRepository) {}
  private readonly logger = new Logger(TicketService.name);

  async createTicket(userId: string, data: TicketCreate) {
    const ticket = await this.ticketRepository.createTicket(userId, data);

    if (!ticket) {
      throw new BadRequestException('Erro ao criar ticket');
    }

    this.logger.log(`Ticket criado com sucesso: ${JSON.stringify(ticket)}`);
    return ticket;
  }

  async listTickets(userId: string, filter: TicketListFilterInput) {
    const tickets = await this.ticketRepository.findTicketsByUserIdAndFilters(
      userId,
      filter,
    );
    return tickets;
  }
}
