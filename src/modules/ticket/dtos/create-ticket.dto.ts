import { IsEnum, IsString, MinLength } from 'class-validator';
import { TicketReason } from 'src/generated/prisma';

export class CreateTicketDto {
  @IsString({ message: 'O Título deve ser uma string' })
  @MinLength(1, { message: 'O Título é obrigatório' })
  title: string;

  @IsString({ message: 'O assunto deve ser uma string' })
  @MinLength(1, { message: 'O assunto é obrigatório' })
  subject: string;

  @IsEnum(TicketReason, { message: 'A razão é inválida' })
  reason: TicketReason;
}
