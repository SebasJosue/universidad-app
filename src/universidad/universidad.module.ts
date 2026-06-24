import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module.js';
import { UniversidadController } from './universidad.controller.js';
import { UniversidadService } from './universidad.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [UniversidadController],
  providers: [UniversidadService],
})
export class UniversidadModule {}