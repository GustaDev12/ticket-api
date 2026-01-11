import { LoggerService } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'pino-nestjs';

export class CustomLogger implements LoggerService {
  constructor(
    @InjectPinoLogger()
    private readonly logger: PinoLogger,
  ) {}

  verbose(message: string, context?: string) {
    this.logger.trace(message, context);
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, context);
  }

  log(message: string, context?: string) {
    this.logger.info(message, context);
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, context);
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error({ context, trace }, message);
  }
}
