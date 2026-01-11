import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CreateTicketDto } from './dtos/create-ticket.dto';
import { AuthGuard } from '../auth/auth.guard';
import { TicketService } from './ticket.service';
import { JwtPayLoad } from '../auth/types/jwt-payload';
import { QueryListTicketsDto } from './dtos/list-ticket-query.dto';

@Controller('ticket')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post('create')
  @UseGuards(AuthGuard)
  createTicket(@Req() req: Request, @Body() data: CreateTicketDto) {
    const user = req['user'] as JwtPayLoad;
    return this.ticketService.createTicket(user.sub, data);
  }

  @Get('list')
  @UseGuards(AuthGuard)
  listTickets(@Req() req: Request, @Query() query: QueryListTicketsDto) {
    const user = req['user'] as JwtPayLoad;
    console.log(query.limit);
    return this.ticketService.listTickets(user.sub, {
      status: query.status,
      page: Number(query.page),
      limit: query.limit,
    });
  }
}
