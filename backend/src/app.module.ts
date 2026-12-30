import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { LatihanModule } from './latihan/latihan.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AiModule } from './ai/ai.module.js';
import { PrismaModule } from './prisma/prisma.module.js';


@Module({
  imports: [
    PrismaModule,
    AuthModule,
    AiModule,
    LatihanModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
