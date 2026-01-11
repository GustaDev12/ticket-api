import { IsIn, IsNumber, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { TicketStatus } from 'src/generated/prisma';

const ticketStatusValues = [...Object.values(TicketStatus), 'Todos'];

export class QueryListTicketsDto {
  @Transform(({ value }: { value: string }) =>
    value === 'Todos' ? undefined : value,
  )
  @IsOptional()
  @IsIn(ticketStatusValues, {
    message: 'status must be a valid TicketStatus or "Todos"',
  })
  status: TicketStatus;

  @Transform(({ value }: { value: string }) => Number(value))
  @IsNumber()
  page: string;

  @Transform(({ value }: { value: string }) => Number(value))
  @IsNumber()
  @Transform(({ value }: { value: number }) => (value > 5 ? 5 : value))
  limit: number;
}
