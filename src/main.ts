import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, Logger, ValidationPipe } from '@nestjs/common';
import { CustomLogger } from './custom.logger';

async function bootstrap() {
  const logger = new Logger(bootstrap.name);
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin: '*',
    },
  });
  app.setGlobalPrefix('api');
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      exceptionFactory(error) {
        const firstError = error[0];
        const errorMessage =
          (firstError.constraints &&
            Object.values(firstError.constraints)[0]) ||
          'Erro de validação.';
        return new BadRequestException(errorMessage);
      },
    }),
  );
  app.useLogger(app.get(CustomLogger));
  await app.listen(process.env.PORT ?? 3001);
  logger.log(`Server is running on port ${process.env.PORT ?? 3001}`);
}

void bootstrap();
