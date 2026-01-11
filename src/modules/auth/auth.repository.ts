import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterData } from './types/register-data';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  async register(data: RegisterData) {
    return await this.prisma.auth.create({
      data: {
        email: data.email,
        password: data.password,
        user: {
          create: {
            fullName: data.fullName,
            role: 'USER',
          },
        },
      },
    });
  }

  findByEmail(email: string) {
    return this.prisma.auth.findUnique({
      where: { email },
      include: {
        user: true,
      },
    });
  }
}
