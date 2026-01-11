import {
  BadRequestException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { AuthRepository } from './auth.repository';
import { RegisterData } from './types/register-data';
import { comparePassword, hashPassword } from 'src/lib/password-bcrypt';
import { LoginData } from './types/login-data';
import { JwtService } from '@nestjs/jwt';
import { UsersRepository } from '../users/users.repository';
import { JwtPayLoad } from './types/jwt-payload';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly authRepository: AuthRepository,
    private readonly usersRepository: UsersRepository,
    private jwtService: JwtService,
  ) {}

  async login(data: LoginData) {
    const existingAuth = await this.authRepository.findByEmail(data.email);
    if (!existingAuth) {
      throw new BadRequestException('E-mail inválido!');
    }
    const isPasswordValid = await comparePassword(
      data.password,
      existingAuth.password,
    );
    if (!isPasswordValid) {
      throw new BadRequestException('Senha inválida!');
    }
    const payload: JwtPayLoad = {
      sub: existingAuth.userId,
      role: existingAuth.user.role,
    };
    const accessToken = await this.jwtService.signAsync(payload);
    this.logger.log('Login realizado com sucesso!');
    return {
      message: 'Login realizado com sucesso!',
      accessToken: accessToken,
      data: {
        email: existingAuth.email,
        fullName: existingAuth.user.fullName,
      },
      statusCode: HttpStatus.OK,
    };
  }

  async register(data: RegisterData) {
    const existingUser = await this.usersRepository.findUserByName(
      data.fullName,
    );
    if (existingUser) {
      throw new BadRequestException('Já existe um usuário com esse nome!');
    }
    const existingAuth = await this.authRepository.findByEmail(data.email);
    if (existingAuth) {
      throw new BadRequestException('Já existe um usuário com esse e-mail');
    }
    const password = await hashPassword(data.password);
    const auth = await this.authRepository.register({ ...data, password });
    if (!auth) {
      throw new InternalServerErrorException('Erro ao criar usuário');
    }
    const payload: JwtPayLoad = {
      sub: auth.userId,
      role: 'USER',
    };
    const accessToken = await this.jwtService.signAsync(payload);
    this.logger.log(
      'Novo usuário criado com sucesso!' +
        JSON.stringify({
          data: {
            email: data.email,
            fullName: data.fullName,
          },
        }),
    );
    return {
      message: 'Usuário criado com sucesso!',
      accessToken: accessToken,
      data: {
        email: data.email,
        fullName: data.fullName,
      },
      statusCode: HttpStatus.CREATED,
    };
  }

  async me(id: string) {
    const user = await this.usersRepository.findUserById(id);
    if (!user) {
      throw new BadRequestException('Usuário não encontrado!');
    }
    return {
      message: 'Usuário encontrado com sucesso!',
      data: {
        email: user.auth?.email,
        fullName: user.fullName,
      },
      statusCode: HttpStatus.OK,
    };
  }
}
