import {
  Body,
  Controller,
  Post,
} from '@nestjs/common';

import { UniversidadService } from './universidad.service.js';

import { Peticion1Dto } from './dto/peticion1.dto.js';
import { Peticion2Dto } from './dto/peticion2.dto.js';
import { Peticion3Dto } from './dto/peticion3.dto.js';

@Controller('universidad')
export class UniversidadController {
  constructor(
    private readonly universidadService: UniversidadService,
  ) {}

  @Post('peticion1')
  peticion1(
    @Body() data: Peticion1Dto,
  ) {
    return this.universidadService.peticion1(data);
  }

  @Post('peticion2')
  peticion2(
    @Body() data: Peticion2Dto,
  ) {
    return this.universidadService.peticion2(data);
  }

  @Post('peticion3')
  peticion3(
    @Body() data: Peticion3Dto,
  ) {
    return this.universidadService.peticion3(data);
  }
}