import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findUserByName(name: string) {
    return await this.prisma.user.findFirst({
      where: {
        fullName: name,
      },
    });
  }

  async findUserById(id: string) {
    return await this.prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        auth: true,
      },
    });
  }

  async findTicketsByUserId(userId: string) {
    return await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      include: {
        tickets: true,
      },
    });
  }
}
