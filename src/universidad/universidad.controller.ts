import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';

import { UniversidadService } from './universidad.service.js';

import { CreateCarreraDto } from './dto/create-carrera.dto.js';
import { CreateMateriaDto } from './dto/create-materia.dto.js';
import { CreateCicloDto } from './dto/create-ciclo.dto.js';
import { CreateEstudianteDto } from './dto/create-estudiante.dto.js';
import { CreateMatriculaDto } from './dto/create-matricula.dto.js';
import { CreateLaboratorioDto } from './dto/create-laboratorio.dto.js';

@Controller('universidad')
export class UniversidadController {
  constructor(
    private readonly universidadService: UniversidadService,
  ) {}

  @Post('carrera')
  createCarrera(
    @Body() data: CreateCarreraDto,
  ) {
    return this.universidadService.createCarrera(data);
  }

  @Post('materia')
  createMateria(
    @Body() data: CreateMateriaDto,
  ) {
    return this.universidadService.createMateria(data);
  }

  @Post('ciclo')
  createCiclo(
    @Body() data: CreateCicloDto,
  ) {
    return this.universidadService.createCiclo(data);
  }

  @Post('estudiante')
  createEstudiante(
    @Body() data: CreateEstudianteDto,
  ) {
    return this.universidadService.createEstudiante(data);
  }

  @Post('matricula')
  createMatricula(
    @Body() data: CreateMatriculaDto,
  ) {
    return this.universidadService.createMatricula(data);
  }

  @Post('laboratorio')
  createLaboratorio(
    @Body() data: CreateLaboratorioDto,
  ) {
    return this.universidadService.createLaboratorio(data);
  }

  @Get('peticion1')
  peticion1() {
    return this.universidadService.peticion1();
  }

  @Get('peticion2')
  peticion2() {
    return this.universidadService.peticion2();
  }

  @Get('peticion3')
  peticion3() {
    return this.universidadService.peticion3();
  }
}