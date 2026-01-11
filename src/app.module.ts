import { Module } from '@nestjs/common';
import { PrismaModule } from './modules/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { LoggerModule } from 'pino-nestjs';
import { CustomLogger } from './custom.logger';
import { TicketModule } from './modules/ticket/ticket.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    TicketModule,
    LoggerModule.forRoot(),
  ],
  controllers: [],
  providers: [CustomLogger],
  exports: [CustomLogger],
})
export class AppModule {}
