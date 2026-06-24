import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module.js';
import { UniversidadModule } from './universidad/universidad.module.js';

@Module({
  imports: [PrismaModule, UniversidadModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
