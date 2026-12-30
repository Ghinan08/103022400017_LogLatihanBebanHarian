import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '../rate-limit.guard.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { AiService } from './ai.service.js';
import { ParseLatihanDto } from './dto/parse-latihan.dto.js';

@UseGuards(JwtAuthGuard, ThrottlerGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @Post('parse-latihan')
  @HttpCode(200)
  parse(@Body() dto: ParseLatihanDto) {
    return this.ai.parseLatihan(dto.teks);
  }
}
