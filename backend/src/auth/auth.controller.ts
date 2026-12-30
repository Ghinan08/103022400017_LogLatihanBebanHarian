import { Body, Controller, HttpCode, Post, UnauthorizedException, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Throttle, ThrottlerGuard } from '../rate-limit.guard.js';
import { LoginDto } from './login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly jwt: JwtService) {}

  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto) {
    const { APP_USERNAME, APP_PASSWORD } = process.env;
    if (!APP_PASSWORD || dto.username !== APP_USERNAME || dto.password !== APP_PASSWORD) {
      throw new UnauthorizedException('Username atau password salah');
    }
    return { access_token: await this.jwt.signAsync({ sub: dto.username }) };
  }
}
