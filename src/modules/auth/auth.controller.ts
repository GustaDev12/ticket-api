import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { LoginDTO } from './dtos/login.dto';
import { RegisterDTO } from './dtos/register.dto';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import { JwtPayLoad } from './types/jwt-payload';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() data: LoginDTO) {
    return this.authService.login(data);
  }

  @Post('register')
  async register(@Body() data: RegisterDTO) {
    return this.authService.register(data);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req: Request) {
    const user = req['user'] as JwtPayLoad;
    return this.authService.me(user.sub);
  }
}
