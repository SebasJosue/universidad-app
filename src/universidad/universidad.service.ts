import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { CreateCarreraDto } from './dto/create-carrera.dto.js';
import { CreateMateriaDto } from './dto/create-materia.dto.js';
import { CreateCicloDto } from './dto/create-ciclo.dto.js';
import { CreateEstudianteDto } from './dto/create-estudiante.dto.js';
import { CreateMatriculaDto } from './dto/create-matricula.dto.js';
import { CreateLaboratorioDto } from './dto/create-laboratorio.dto.js';

@Injectable()
export class UniversidadService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  createCarrera(data: CreateCarreraDto) {
    return this.prisma.carrera.create({
      data,
    });
  }

  createMateria(data: CreateMateriaDto) {
    return this.prisma.materia.create({
      data,
    });
  }

  createCiclo(data: CreateCicloDto) {
    return this.prisma.ciclo.create({
      data,
    });
  }

  createEstudiante(data: CreateEstudianteDto) {
    return this.prisma.estudiante.create({
      data,
    });
  }

  createMatricula(data: CreateMatriculaDto) {
    return this.prisma.matricula.create({
      data,
    });
  }

  createLaboratorio(data: CreateLaboratorioDto) {
    return this.prisma.laboratorio.create({
      data,
    });
  }

  async peticion1() {
    return this.prisma.carrera.findMany({
      include: {
        materias: true,
      },
    });
  }

  async peticion2() {
    return this.prisma.ciclo.findMany({
      where: {
        activo: true,
      },
      include: {
        matriculas: {
          where: {
            activa: true,
          },
          include: {
            estudiante: true,
          },
        },
      },
    });
  }

  async peticion3() {
    return this.prisma.laboratorio.findMany({
      include: {
        ciclo: true,
        materia: true,
      },
    });
  }
}